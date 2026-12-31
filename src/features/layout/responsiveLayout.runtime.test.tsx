// Renders the real ZORA View, Card, and Image with per-breakpoint layout props through react-native-web in a private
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
// react-native-web reads the viewport from the DOM, which happy-dom does not lay out, so Surface's
// responsive runtime receives an explicit viewport width instead.
const viewport = { width: 1024 };
const dimensions = {
  addEventListener: () => ({ remove: () => undefined }),
  get: () => ({ fontScale: 1, height: 800, scale: 1, width: viewport.width }),
};
// A web bundler aliases `react-native` to `react-native-web`, and Surface's web build imports the
// latter directly, so both specifiers have to resolve to the same mocked module.
const reactNative = { ...reactNativeWeb, Dimensions: dimensions };
await mock.module('react-native', () => reactNative);
await mock.module('react-native-web', () => reactNative);
// Surface's native-only peers are irrelevant to View background layers and cannot load under Bun.
await mock.module('react-native-safe-area-context', () => ({
  SafeAreaInsetsContext: React.createContext(null),
}));
await mock.module('react-native-svg', () => ({ SvgUri: () => null }));

const { ThemeProvider } = await import('@ankhorage/surface');
const { Grid } = await import('../layout/adapters/inbound/Grid');
const { View } = await import('../layout/adapters/inbound/View');
const { Divider } = await import('../layout/adapters/inbound/Divider');
const { Card } = await import('../card/adapters/inbound/Card');
const { Image } = await import('../image/adapters/inbound/Image');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Renders one element at a viewport width and returns the DOM container for style assertions. */
function renderInTheme(element: React.ReactElement, viewportWidth: number) {
  viewport.width = viewportWidth;
  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);
  act(() => {
    root.render(<ThemeProvider>{element}</ThemeProvider>);
  });
  return { container, unmount: () => act(() => root.unmount()) };
}

/*** Reads one rendered element's inline style by test id. */
function readStyle(container: HTMLElement, id: string): CSSStyleDeclaration {
  const element = container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
  if (element === null) throw new Error(`Missing element ${id}`);
  return element.style;
}

/*** Reads the Surface Grid wrapper style around one ZORA child. */
function readParentStyle(container: HTMLElement, id: string): CSSStyleDeclaration {
  const element = container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
  if (element === null || element.parentElement === null) {
    throw new Error(`Missing parent for ${id}`);
  }
  return element.parentElement.style;
}

// Surface breakpoints are min-width: base 0, sm 480, md 768, lg 1024, xl 1280, so the evidenced
// `max-width: 767px` / `min-width: 768px` boundary is exactly `base` / `md`.
const widths = { base: '100%', lg: '29.74%', md: '41.8%' } as const;

test.each([
  [767, '100%'],
  [768, '41.8%'],
  [1024, '29.74%'],
])('View and Card resolve responsive width and maxWidth at %ipx', (viewport, expected) => {
  const { container, unmount } = renderInTheme(
    <>
      <View maxWidth={widths} testID="view" width={widths} />
      <Card maxWidth={widths} testID="card" title="Card" width={widths} />
    </>,
    viewport,
  );

  for (const id of ['view', 'card']) {
    expect(readStyle(container, id).width).toBe(expected);
    expect(readStyle(container, id).maxWidth).toBe(expected);
  }
  unmount();
});

test('View resolves responsive flex and gap per breakpoint', () => {
  const element = (
    <View
      columnGap={{ base: 4, md: 8 }}
      flex={{ base: 1, md: 2 }}
      gap={{ base: 4, md: 8 }}
      rowGap={{ base: 4, md: 8 }}
      testID="flex"
    />
  );
  const mobile = renderInTheme(element, 600);
  const mobileStyle = readStyle(mobile.container, 'flex');
  expect([mobileStyle.flexGrow, mobileStyle.gap, mobileStyle.columnGap]).toEqual([
    '1',
    '4px',
    '4px',
  ]);
  mobile.unmount();

  const desktop = renderInTheme(element, 900);
  const desktopStyle = readStyle(desktop.container, 'flex');
  expect([desktopStyle.flexGrow, desktopStyle.gap, desktopStyle.columnGap]).toEqual([
    '2',
    '8px',
    '8px',
  ]);
  desktop.unmount();
});

test.each([
  [320, '100%', '-7.752px', '7.752px'],
  [768, '50%', '-15.504px', '15.504px'],
  [1024, '33.333333333333336%', '-17px', '17px'],
])(
  'Grid resolves responsive columns and gaps at %ipx',
  (viewport, width, marginLeft, paddingLeft) => {
    const { container, unmount } = renderInTheme(
      <Grid
        cols={{ base: 1, md: 2, lg: 3 }}
        gap={{ base: 15.504, md: 31.008, lg: 34 }}
        testID="grid"
      >
        <View testID="grid-item" />
      </Grid>,
      viewport,
    );

    expect(readStyle(container, 'grid').marginLeft).toBe(marginLeft);
    const itemStyle = readParentStyle(container, 'grid-item');
    expect(itemStyle.width).toBe(width);
    expect(itemStyle.paddingLeft).toBe(paddingLeft);
    unmount();
  },
);

test('View renders responsive visibility subtrees only while they are active', () => {
  const element = (
    <View when={{ base: true, md: false }}>
      <button type="button">Back to content</button>
    </View>
  );
  const compact = renderInTheme(element, 600);
  expect(compact.container.querySelector('button')?.textContent).toBe('Back to content');
  compact.unmount();

  const desktop = renderInTheme(element, 900);
  expect(desktop.container.querySelector('button')).toBeNull();
  desktop.unmount();
});

test('View resolves responsive direction, wrap, align, and justify per breakpoint', () => {
  const element = (
    <View
      align={{ base: 'flex-start', md: 'center' }}
      direction={{ base: 'column', md: 'row' }}
      justify={{ base: 'center', md: 'space-between' }}
      testID="layout"
      wrap={{ base: 'nowrap', md: 'wrap' }}
    />
  );
  const mobile = renderInTheme(element, 600);
  const mobileStyle = readStyle(mobile.container, 'layout');
  expect([
    mobileStyle.flexDirection,
    mobileStyle.flexWrap,
    mobileStyle.alignItems,
    mobileStyle.justifyContent,
  ]).toEqual(['column', 'nowrap', 'flex-start', 'center']);
  mobile.unmount();

  const desktop = renderInTheme(element, 900);
  const desktopStyle = readStyle(desktop.container, 'layout');
  expect([
    desktopStyle.flexDirection,
    desktopStyle.flexWrap,
    desktopStyle.alignItems,
    desktopStyle.justifyContent,
  ]).toEqual(['row', 'wrap', 'center', 'space-between']);
  desktop.unmount();
});

test('Divider resolves responsive relative bounds and placement through Surface', () => {
  const element = (
    <Divider
      bottom={{ base: 0, md: 8 }}
      maxWidth={{ base: '50%', md: '75%' }}
      position={{ base: 'relative', md: 'absolute' }}
      right={{ base: 0, md: 12 }}
      testID="divider"
      top={{ base: 4, md: 0 }}
    />
  );
  const mobile = renderInTheme(element, 600);
  const mobileStyle = readStyle(mobile.container, 'divider');
  expect([mobileStyle.width, mobileStyle.maxWidth, mobileStyle.position, mobileStyle.top]).toEqual([
    '100%',
    '50%',
    'relative',
    '4px',
  ]);
  mobile.unmount();

  const desktop = renderInTheme(element, 900);
  const desktopStyle = readStyle(desktop.container, 'divider');
  expect([
    desktopStyle.maxWidth,
    desktopStyle.position,
    desktopStyle.right,
    desktopStyle.bottom,
  ]).toEqual(['75%', 'absolute', '12px', '8px']);
  desktop.unmount();
});

test.each([
  [600, '100%'],
  [900, '41.8%'],
])('Image resolves responsive width and maxWidth at %ipx', (viewport, expected) => {
  const { container, unmount } = renderInTheme(
    <>
      <Image
        alt="a"
        maxWidth={widths}
        source="https://example.test/a.png"
        testID="image"
        width={widths}
      />
      <Image alt="b" maxWidth={widths} source={null} testID="placeholder" width={widths} />
    </>,
    viewport,
  );

  for (const id of ['image', 'placeholder']) {
    expect(readStyle(container, id).width).toBe(expected);
    expect(readStyle(container, id).maxWidth).toBe(expected);
  }
  unmount();
});
