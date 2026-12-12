import { afterAll, expect, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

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

interface CapturedGridProps {
  readonly contentHeight: number;
  readonly height: number;
  readonly items: readonly { id: string }[];
}
const captured: CapturedGridProps[] = [];

await mock.module('react-native', () => ({
  View: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));
await mock.module('../../../grid-view/public', () => ({
  GridView: (
    props: CapturedGridProps & { renderItem: (item: { id: string }) => React.ReactNode },
  ) => {
    captured.push(props);
    // Emulates GridView culling: only items intersecting the viewport height are mounted.
    const visible = props.items.slice(0, Math.ceil(props.height / 56) + 1);
    return (
      <div>
        {visible.map((item) => (
          <div key={item.id}>{props.renderItem(item)}</div>
        ))}
      </div>
    );
  },
}));

const { DataTableGrid } = await import('./DataTableGrid');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

test('renders a bounded window of a large data set through GridView', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const rowIds = Array.from({ length: 10_000 }, (_, index) => `row-${index}`);
  const rendered: number[] = [];

  await act(() =>
    Promise.resolve().then(() =>
      root.render(
        <DataTableGrid
          contentWidth={600}
          renderRow={(index) => {
            rendered.push(index);
            return <span>{`row ${index}`}</span>;
          }}
          rowHeight={56}
          rowIds={rowIds}
          viewportWidth={600}
        />,
      ),
    ),
  );

  const props = captured.at(-1);
  expect(props?.items).toHaveLength(10_000);
  expect(props?.contentHeight).toBe(560_000);
  expect(props?.height).toBeLessThan(560_000);
  expect(rendered.length).toBeLessThan(20);
  expect(host.textContent).toContain('row 0');
  expect(host.textContent).not.toContain('row 9999');

  await act(() => Promise.resolve().then(() => root.unmount()));
  host.remove();
});
