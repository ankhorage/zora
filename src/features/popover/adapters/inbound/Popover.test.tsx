import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { PopoverProps } from '../../../../types/popover';

const browser = new Window();
const globals = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
const previousGlobals = globals.map(
  (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
);
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

interface SheetRequest {
  readonly content: React.ReactNode;
  readonly contentMode?: string;
  readonly onDismiss?: () => void;
}

const environment = { breakpoint: 'lg', platform: 'web' };
let sheet: SheetRequest | undefined;
let showSheet: ((content: React.ReactNode) => void) | undefined;
let surfaceOpenChange: ((open: boolean) => void) | undefined;
let hardwareBack: (() => boolean) | undefined;

/*** Dismisses like the shared host does for a backdrop press, swipe down or Escape. */
function dismissSheet() {
  const request = sheet;
  sheet = undefined;
  showSheet?.(null);
  request?.onDismiss?.();
}

const controller = {
  dismiss: dismissSheet,
  present: (request: SheetRequest) => {
    sheet = request;
    showSheet?.(request.content);
  },
};

await mock.module('react-native', () => ({
  BackHandler: {
    addEventListener: (_event: string, listener: () => boolean) => {
      hardwareBack = listener;
      return { remove: () => (hardwareBack = undefined) };
    },
  },
  Platform: {
    get OS() {
      return environment.platform;
    },
  },
  useWindowDimensions: () => ({ height: 800, width: 400 }),
}));
await mock.module('@ankhorage/surface/use-breakpoint', () => ({
  useBreakpoint: () => environment.breakpoint,
}));
await mock.module('@ankhorage/surface/button', () => ({
  Button: ({ children, onPress }: React.PropsWithChildren<{ readonly onPress: () => void }>) => (
    <button onClick={onPress}>{children}</button>
  ),
}));
await mock.module('@ankhorage/surface/popover', () => ({
  Popover: (props: PopoverProps) => {
    surfaceOpenChange = props.onOpenChange;
    return (
      <>
        {props.anchor?.({ close: () => undefined, open: false, toggle: () => undefined })}
        {props.open ? <aside>{props.children}</aside> : null}
      </>
    );
  },
}));
await mock.module('../../../button/public', () => ({
  IconButton: ({ label, onPress }: { label: string; onPress: () => void }) => (
    <button aria-label={label} onClick={onPress} />
  ),
}));
await mock.module('../../../bottom-sheet/public', () => ({
  BottomSheetScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  useBottomSheet: () => controller,
}));
await mock.module('../../../layout/public', () => ({
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../surface/public', () => ({
  Surface: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../gradient/adapters/inbound/GradientRendererContext', () => ({
  GradientRendererProvider: ({ children }: React.PropsWithChildren) => children,
  useOptionalGradientRenderer: () => undefined,
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ mode: 'light' }),
}));
await mock.module('../../../theme/composition/ZoraThemeRuntimeContext', () => ({
  useZoraThemeRuntime: () => ({ themeId: 'test' }),
}));

const { Popover } = await import('./Popover');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Runs one interaction and flushes its React updates. */
function run(work: () => void) {
  return act(() => {
    work();
    return Promise.resolve();
  });
}

/*** Mounts the Popover beside a stand-in for the shared sheet host. */
async function mount(initialOpen = false, props: Partial<PopoverProps> = {}) {
  sheet = undefined;
  document.body.replaceChildren();
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const changes: boolean[] = [];
  let setOpen: (open: boolean) => void = () => undefined;

  function SheetHost() {
    const [content, setContent] = React.useState<React.ReactNode>(null);
    showSheet = setContent;
    return <footer>{content}</footer>;
  }

  function Harness() {
    const [open, setControlled] = React.useState(initialOpen);
    setOpen = setControlled;
    return (
      <Popover
        presentation="responsive"
        triggerIcon={{ name: 'options-outline' }}
        triggerLabel="Options"
        {...(props as object)}
        open={open}
        onOpenChange={(next) => {
          changes.push(next);
          setControlled(next);
        }}
      >
        {props.children ?? <span>Content</span>}
      </Popover>
    );
  }

  /*** Creates a fresh tree so that a rerender reads the current breakpoint. */
  const renderTree = () => (
    <>
      <SheetHost />
      <Harness />
    </>
  );
  await run(() => root.render(renderTree()));

  return {
    changes,
    anchored: () => host.querySelector('aside'),
    sheetContent: () => host.querySelector('footer')?.textContent,
    text: () => host.textContent,
    triggers: () => host.querySelectorAll('button').length,
    press: () => run(() => host.querySelector('button')?.click()),
    resize: (breakpoint: string) => {
      environment.breakpoint = breakpoint;
      return run(() => root.render(renderTree()));
    },
    setOpen: (open: boolean) => run(() => setOpen(open)),
    unmount: () => run(() => root.unmount()),
  };
}

test('presents compact widths in the shared sheet and reports trigger and user dismissal', async () => {
  environment.breakpoint = 'sm';
  const view = await mount();

  await view.press();
  expect(view.changes).toEqual([true]);
  expect(view.sheetContent()).toBe('Content');
  expect(sheet?.contentMode).toBe('direct');
  expect(view.anchored()).toBeNull();

  await run(dismissSheet);
  expect(view.changes).toEqual([true, false]);
  expect(view.sheetContent()).toBe('');

  await view.press();
  await view.press();
  expect(view.changes).toEqual([true, false, true, false]);
  expect(view.sheetContent()).toBe('');
  await view.unmount();
});

test('presents wider widths anchored and forwards its close requests', async () => {
  for (const breakpoint of ['md', 'lg', 'xl']) {
    environment.breakpoint = breakpoint;
    const view = await mount(true);

    expect(view.anchored()?.textContent).toBe('Content');
    expect(sheet).toBeUndefined();
    await run(() => surfaceOpenChange?.(false));
    expect(view.changes).toEqual([false]);
    expect(view.anchored()).toBeNull();
    await view.unmount();
  }
});

test('closes through a bound state change without emitting a change of its own', async () => {
  environment.breakpoint = 'base';
  const view = await mount(true);

  await view.setOpen(false);
  expect(view.changes).toEqual([]);
  expect(sheet).toBeUndefined();
  await view.unmount();
});

test('keeps one overlay and the open state while resizing', async () => {
  environment.breakpoint = 'base';
  const view = await mount(true);
  expect(view.sheetContent()).toBe('Content');

  await view.resize('lg');
  expect(view.sheetContent()).toBe('');
  expect(view.anchored()?.textContent).toBe('Content');

  await view.resize('sm');
  expect(view.sheetContent()).toBe('Content');
  expect(view.anchored()).toBeNull();
  expect(view.changes).toEqual([]);
  await view.unmount();
});

test('closes both presentations with the hardware back button', async () => {
  environment.platform = 'android';
  for (const breakpoint of ['base', 'lg']) {
    environment.breakpoint = breakpoint;
    const view = await mount(true);

    await run(() => void hardwareBack?.());
    expect(view.changes).toEqual([false]);
    expect(hardwareBack).toBeUndefined();
    await view.unmount();
  }
  environment.platform = 'web';
});

test('does not present or change the sheet while interaction is passive', async () => {
  environment.breakpoint = 'base';
  const view = await mount(true, { interactionPolicy: 'passive' });

  expect(sheet).toBeUndefined();
  await view.press();
  expect(view.changes).toEqual([]);
  await view.unmount();
});

test('keeps the anchored presentation on compact widths unless responsive is requested', async () => {
  environment.breakpoint = 'base';
  const view = await mount(true, { presentation: 'anchored' });

  expect(view.anchored()?.textContent).toBe('Content');
  expect(sheet).toBeUndefined();
  await view.unmount();
});

test('renders inline content in place on wider widths without a trigger or overlay', async () => {
  environment.breakpoint = 'lg';
  const view = await mount(false, { presentation: 'inline' });

  expect(view.text()).toBe('Content');
  expect(view.anchored()).toBeNull();
  expect(sheet).toBeUndefined();
  expect(view.triggers()).toBe(0);
  await view.unmount();
});

test('moves the same inline content behind one trigger into the sheet on compact widths', async () => {
  environment.breakpoint = 'base';
  const view = await mount(false, { presentation: 'inline' });

  expect(view.text()).toBe('');
  expect(view.triggers()).toBe(1);
  await view.press();
  expect(view.changes).toEqual([true]);
  expect(view.sheetContent()).toBe('Content');
  expect(view.text()).toBe('Content');

  await view.resize('lg');
  expect(view.sheetContent()).toBe('');
  expect(view.text()).toBe('Content');
  await view.unmount();
});

test('expands a popover nested in a popover sheet without replacing that sheet', async () => {
  environment.breakpoint = 'base';
  const view = await mount(true, {
    presentation: 'inline',
    children: (
      <Popover presentation="responsive" triggerIcon={{ name: 'list' }} triggerLabel="More">
        <span>Nested</span>
      </Popover>
    ),
  });
  await run(() => document.querySelector<HTMLElement>('[aria-label="More"]')?.click());
  expect(view.sheetContent()).toBe('Nested');
  // The parent content, including the nested trigger, is still what the one sheet shows.
  expect(document.querySelector('footer [aria-label="More"]')).not.toBeNull();
  expect(view.changes).toEqual([]);
  await view.unmount();
});
