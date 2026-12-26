// Renders the real ZORA View, Card, and Image with percentage widths through react-native-web in a private
// happy-dom window. The module mock is process-wide in Bun, so this file relies on the
// repository's `bun test --isolate` script; DOM globals are restored in afterAll.
import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const browser = new Window();
const globalKeys = [
  'window',
  'document',
  'Node',
  'navigator',
  'ShadowRoot',
  'IS_REACT_ACT_ENVIRONMENT',
] as const;
const previousGlobals = globalKeys.map(
  (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
);
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  ShadowRoot: browser.ShadowRoot,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

const reactNativeWeb = await import('react-native-web');
await mock.module('react-native', () => reactNativeWeb);
// Surface's native-only peers are irrelevant to View background layers and cannot load under Bun.
await mock.module('react-native-safe-area-context', () => ({
  SafeAreaInsetsContext: React.createContext(null),
}));
await mock.module('react-native-svg', () => ({ SvgUri: () => null }));

const { ThemeProvider } = await import('@ankhorage/surface');
const { View } = await import('../layout/adapters/inbound/View');
const { Card } = await import('../card/adapters/inbound/Card');
const { Grid } = await import('../layout/adapters/inbound/Grid');
const { Image } = await import('../image/adapters/inbound/Image');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Renders one element in a ZORA theme and returns the DOM container for style assertions. */
function renderInTheme(element: React.ReactElement) {
  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);
  act(() => {
    root.render(<ThemeProvider>{element}</ThemeProvider>);
  });
  return { container, unmount: () => act(() => root.unmount()) };
}

test('View keeps numeric widths and applies percentage widths', () => {
  const { container, unmount } = renderInTheme(
    <>
      <View testID="numeric" width={120} />
      <View maxWidth="80%" minWidth="10%" testID="relative" width="50%" />
    </>,
  );

  const numeric = container.querySelector('[data-testid="numeric"]') as HTMLElement;
  const relative = container.querySelector('[data-testid="relative"]') as HTMLElement;
  expect(numeric.style.width).toBe('120px');
  expect(relative.style.width).toBe('50%');
  expect(relative.style.minWidth).toBe('10%');
  expect(relative.style.maxWidth).toBe('80%');
  unmount();
});

test('Card applies percentage width props through the Surface boundary', () => {
  const { container, unmount } = renderInTheme(
    <Card maxWidth="60%" minWidth="20%" testID="card" title="Card" width="33.3%" />,
  );

  const card = container.querySelector('[data-testid="card"]') as HTMLElement;
  expect(card.style.width).toBe('33.3%');
  expect(card.style.minWidth).toBe('20%');
  expect(card.style.maxWidth).toBe('60%');
  unmount();
});

test('Image applies percentage width, numeric width, and the placeholder percentage width', () => {
  const { container, unmount } = renderInTheme(
    <>
      <Image alt="a" source="https://example.test/a.png" testID="percent" width="40%" />
      <Image alt="b" source="https://example.test/b.png" testID="numeric" width={64} />
      <Image alt="c" source={null} testID="placeholder" width="25%" />
    </>,
  );

  const read = (id: string) =>
    (container.querySelector(`[data-testid="${id}"]`) as HTMLElement).style.width;
  expect(read('percent')).toBe('40%');
  expect(read('numeric')).toBe('64px');
  expect(read('placeholder')).toBe('25%');
  unmount();
});

test('Image applies maxWidth to the rendered image and the placeholder', () => {
  const { container, unmount } = renderInTheme(
    <>
      <Image alt="a" maxWidth="100%" source="https://example.test/a.png" testID="percent" />
      <Image alt="b" maxWidth={200} source="https://example.test/b.png" testID="numeric" />
      <Image alt="c" maxWidth="50%" source={null} testID="placeholder" />
    </>,
  );

  const read = (id: string) =>
    (container.querySelector(`[data-testid="${id}"]`) as HTMLElement).style.maxWidth;
  expect(read('percent')).toBe('100%');
  expect(read('numeric')).toBe('200px');
  expect(read('placeholder')).toBe('50%');
  unmount();
});

test('Grid applies the width bounds of the active breakpoint', () => {
  const { container, unmount } = renderInTheme(
    <Grid maxWidth={{ base: 767, md: 1024, lg: 1200 }} minWidth="10%" testID="grid" />,
  );

  const grid = container.querySelector('[data-testid="grid"]') as HTMLElement;
  // The private window reports no width, so the base bound applies.
  expect(grid.style.maxWidth).toBe('767px');
  expect(grid.style.minWidth).toBe('10%');
  unmount();
});
