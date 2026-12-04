import type { GridRectItem, GridViewport } from '@ankhorage/grid-view';
import { afterAll, afterEach, beforeEach, expect, jest, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import React from 'react';
import { createRoot } from 'react-dom/client';

import type { GridScrollAxis } from '../../../../types/grid-view';
import type { ScrollGestureLock } from '../../../../types/layout';
import { ScrollGestureLockContext } from '../../../layout/adapters/inbound/ScrollGestureLockContext';

type NativeScrollEvent = Readonly<{
  nativeEvent: Readonly<{ contentOffset: { x: number; y: number } }>;
}>;
type NativeScrollProps = Readonly<{
  onScrollBeginDrag?: (event: NativeScrollEvent) => void;
  onMomentumScrollEnd?: (event: NativeScrollEvent) => void;
  onScroll?: (event: NativeScrollEvent) => void;
  testID?: string;
}>;
type ScrollRequest = Readonly<{ animated?: boolean; x?: number; y?: number }>;

const browser = new Window();
const globalKeys = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
const previousGlobals = globalKeys.map(
  (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
);
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

const scrollHandlers = new Map<string, NativeScrollProps>();
const nativeRequests: (readonly [GridScrollAxis, number, boolean])[] = [];
let itemScrollLock: ScrollGestureLock | undefined;
const ScrollView = React.forwardRef<
  { scrollTo: (request: ScrollRequest) => void },
  React.PropsWithChildren<NativeScrollProps>
>(function ScrollView({ children, onMomentumScrollEnd, onScroll, onScrollBeginDrag, testID }, ref) {
  React.useEffect(() => {
    if (testID !== undefined)
      scrollHandlers.set(testID, { onMomentumScrollEnd, onScroll, onScrollBeginDrag, testID });
    return () => {
      if (testID !== undefined) scrollHandlers.delete(testID);
    };
  }, [onMomentumScrollEnd, onScroll, onScrollBeginDrag, testID]);
  React.useImperativeHandle(ref, () => ({
    scrollTo: ({ animated = false, x, y }) => {
      if (x !== undefined) nativeRequests.push(['x', x, animated]);
      if (y !== undefined) nativeRequests.push(['y', y, animated]);
    },
  }));
  return <div data-testid={testID}>{children}</div>;
});

const View = React.forwardRef<
  { measureInWindow: (callback: (x: number, y: number) => void) => void },
  React.PropsWithChildren<{ testID?: string }>
>(function View({ children, testID }, ref) {
  React.useImperativeHandle(ref, () => ({ measureInWindow: (callback) => callback(0, 0) }));
  return <div data-testid={testID}>{children}</div>;
});

await mock.module('react-native', () => ({
  Platform: { OS: 'ios' },
  Pressable: ({ children }: React.PropsWithChildren) => <button>{children}</button>,
  ScrollView,
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
  View,
}));

const { GridView } = await import('./GridView');

beforeEach(() => {
  jest.useFakeTimers();
  itemScrollLock = undefined;
  nativeRequests.length = 0;
  scrollHandlers.clear();
});

afterEach(() => {
  jest.useRealTimers();
});

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

test('reconciles the published viewport with late native animation frames after watchdog fallback', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const published: GridViewport[] = [];
  const physicalOffsets: number[] = [];
  const items: readonly GridRectItem[] = [{ height: 20, id: 'far', width: 20, x: 10, y: 272 }];

  function Consumer() {
    return (
      <GridView
        contentHeight={1000}
        contentWidth={1000}
        focusedItemId="far"
        height={100}
        items={items}
        onViewportChange={(next) => {
          published.push(next);
        }}
        renderItem={() => null}
        testID="grid"
        viewportConstraints={{ world: { height: 1000, width: 1000, x: 0, y: 0 } }}
        width={100}
      />
    );
  }

  try {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.render(<Consumer />);
      }),
    );
    expect(nativeRequests).toEqual([['y', 200, true]]);
    expect(published.map((viewport) => viewport.offsetY)).toEqual([200]);

    await dispatchNativeScrollAsync('grid-vertical-scroll', 40, physicalOffsets);
    await React.act(() =>
      Promise.resolve().then(() => {
        jest.advanceTimersByTime(700);
      }),
    );
    expect(published.map((viewport) => viewport.offsetY)).toEqual([200, 40]);

    await dispatchNativeScrollAsync('grid-vertical-scroll', 100, physicalOffsets);
    await dispatchNativeScrollAsync('grid-vertical-scroll', 200, physicalOffsets);
    await dispatchNativeScrollEndAsync('grid-vertical-scroll', 200, physicalOffsets);

    expect(physicalOffsets).toEqual([40, 100, 200, 200]);
    expect(published.map((viewport) => viewport.offsetY)).toEqual([200, 40, 100, 200]);
    expect(published.at(-1)?.offsetY).toBe(physicalOffsets.at(-1));
    expect(nativeRequests).toEqual([['y', 200, true]]);
    expect(jest.getTimerCount()).toBe(0);
  } finally {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.unmount();
      }),
    );
    host.remove();
  }
});

test('positions a controlled initial viewport without publishing a synthetic pan', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const published: GridViewport[] = [];

  try {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.render(
          <GridView
            contentHeight={1000}
            contentWidth={1000}
            height={100}
            items={[]}
            renderItem={() => null}
            testID="grid"
            viewport={{
              height: 100,
              offsetX: 120,
              offsetY: 240,
              pixelsPerUnitX: 1,
              pixelsPerUnitY: 1,
              width: 100,
            }}
            viewportConstraints={{ world: { height: 1000, width: 1000, x: 0, y: 0 } }}
            width={100}
            onViewportChange={(next) => published.push(next)}
          />,
        );
      }),
    );
    expect(nativeRequests).toEqual([
      ['x', 120, false],
      ['y', 240, false],
    ]);
    expect(published).toEqual([]);
  } finally {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.unmount();
      }),
    );
    host.remove();
  }
});

test('restores a native scroll frame and suppresses its viewport proposal while an item gesture owns the grid', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const published: GridViewport[] = [];

  try {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.render(
          <GridView
            contentHeight={1000}
            contentWidth={1000}
            height={100}
            items={[{ height: 20, id: 'item', width: 20, x: 0, y: 0 }]}
            renderItem={() => <ItemGestureOwner />}
            testID="grid"
            viewportConstraints={{ world: { height: 1000, width: 1000, x: 0, y: 0 } }}
            width={100}
            onViewportChange={(next) => published.push(next)}
          />,
        );
      }),
    );
    let release: (() => void) | undefined;
    await React.act(() =>
      Promise.resolve().then(() => {
        release = itemScrollLock?.acquire();
      }),
    );
    if (!release)
      throw new Error('Expected the rendered item to receive GridView scroll ownership.');

    await dispatchNativeScrollAsync('grid-vertical-scroll', 24, []);

    expect(published).toEqual([]);
    expect(nativeRequests).toEqual([['y', 0, false]]);

    await dispatchNativeScrollAsync('grid-vertical-scroll', 0, []);

    expect(published).toEqual([]);

    await React.act(() =>
      Promise.resolve().then(() => {
        release();
      }),
    );
  } finally {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.unmount();
      }),
    );
    host.remove();
  }
});

test('retains restore ownership through delayed native lifecycle events after an item gesture releases', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const published: GridViewport[] = [];

  try {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.render(
          <GridView
            contentHeight={1000}
            contentWidth={1000}
            height={100}
            items={[{ height: 20, id: 'item', width: 20, x: 0, y: 0 }]}
            renderItem={() => <ItemGestureOwner />}
            testID="grid"
            viewportConstraints={{ world: { height: 1000, width: 1000, x: 0, y: 0 } }}
            width={100}
            onViewportChange={(next) => published.push(next)}
          />,
        );
      }),
    );
    let release: (() => void) | undefined;
    await React.act(() =>
      Promise.resolve().then(() => {
        release = itemScrollLock?.acquire();
      }),
    );
    if (!release)
      throw new Error('Expected the rendered item to receive GridView scroll ownership.');

    await dispatchNativeScrollAsync('grid-vertical-scroll', 24, []);
    await React.act(() =>
      Promise.resolve().then(() => {
        release();
      }),
    );
    await dispatchNativeScrollBeganAsync('grid-vertical-scroll', 24);
    await dispatchNativeScrollEndAsync('grid-vertical-scroll', 24, []);
    await React.act(() =>
      Promise.resolve().then(() => {
        jest.advanceTimersByTime(1000);
      }),
    );
    await dispatchNativeScrollAsync('grid-vertical-scroll', 0, []);

    expect(published).toEqual([]);
    expect(nativeRequests).toEqual([
      ['y', 0, false],
      ['y', 0, false],
      ['y', 0, false],
    ]);
  } finally {
    await React.act(() =>
      Promise.resolve().then(() => {
        root.unmount();
      }),
    );
    host.remove();
  }
});

/*** Acquires the GridView-provided lock so the test can model a native item responder gesture. */
function ItemGestureOwner() {
  itemScrollLock = React.useContext(ScrollGestureLockContext);
  return null;
}

/*** Delivers one physical native scroll frame through the mounted GridView boundary. */
async function dispatchNativeScrollAsync(
  testID: string,
  offset: number,
  physicalOffsets: number[],
): Promise<void> {
  const handler = scrollHandlers.get(testID)?.onScroll;
  if (!handler) throw new Error(`Missing native scroll handler for ${testID}.`);
  physicalOffsets.push(offset);
  await React.act(() =>
    Promise.resolve().then(() => {
      handler(createNativeScrollEvent(offset));
    }),
  );
}

/** Delivers the native drag-begin signal for an axis without treating it as a user gesture in the harness. */
async function dispatchNativeScrollBeganAsync(testID: string, offset: number): Promise<void> {
  const handler = scrollHandlers.get(testID)?.onScrollBeginDrag;
  if (!handler) throw new Error(`Missing native scroll-begin handler for ${testID}.`);
  await React.act(() =>
    Promise.resolve().then(() => {
      handler(createNativeScrollEvent(offset));
    }),
  );
}

/*** Delivers the native momentum-end signal after the final physical offset is observed. */
async function dispatchNativeScrollEndAsync(
  testID: string,
  offset: number,
  physicalOffsets: number[],
): Promise<void> {
  const handler = scrollHandlers.get(testID)?.onMomentumScrollEnd;
  if (!handler) throw new Error(`Missing native scroll-end handler for ${testID}.`);
  physicalOffsets.push(offset);
  await React.act(() =>
    Promise.resolve().then(() => {
      handler(createNativeScrollEvent(offset));
    }),
  );
}

/*** Builds the native event shape GridView receives from either scroll axis. */
function createNativeScrollEvent(offset: number): NativeScrollEvent {
  return { nativeEvent: { contentOffset: { x: 0, y: offset } } };
}
