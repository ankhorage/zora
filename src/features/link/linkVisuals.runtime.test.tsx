// Renders the real ZORA web Link through react-native-web in a private happy-dom window. The module
// mock is process-wide in Bun, so this file relies on the repository's `bun test --isolate` script.
import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import { linkMeta } from './linkMeta';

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
await mock.module('react-native-safe-area-context', () => ({
  SafeAreaInsetsContext: React.createContext(null),
}));
await mock.module('react-native-svg', () => ({ SvgUri: () => null }));

const { ThemeProvider } = await import('@ankhorage/surface');
const { Link } = await import('./adapters/inbound/Link.web');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Renders one element in a ZORA theme and returns the DOM container. */
function renderInTheme(element: React.ReactElement) {
  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);
  act(() => {
    root.render(<ThemeProvider>{element}</ThemeProvider>);
  });
  return { container, unmount: () => act(() => root.unmount()) };
}

test('declares only non-interactive visuals around the Link label', () => {
  expect(linkMeta.allowedChildren).toEqual([]);
  expect(linkMeta.slots.leading.allowedChildren).toEqual(['FontGlyph', 'Icon', 'Image']);
  expect(linkMeta.slots.trailing.allowedChildren).toEqual(['FontGlyph', 'Icon', 'Image']);
});

test('keeps label and visuals inside one anchor in source order', () => {
  const { container, unmount } = renderInTheme(
    <Link href="/contact" leading={<span>[a]</span>} trailing={<span>[b]</span>}>
      Contact
    </Link>,
  );

  const anchors = container.querySelectorAll('a');
  expect(anchors.length).toBe(1);
  expect(anchors[0]?.getAttribute('href')).toBe('/contact');
  expect(anchors[0]?.textContent).toBe('[a]Contact[b]');
  unmount();
});

test('keeps the destination of a link that only holds a visual', () => {
  const { container, unmount } = renderInTheme(
    <Link accessibilityLabel="Home" href="/" leading={<span>logo</span>}>
      {''}
    </Link>,
  );

  const anchor = container.querySelector('a');
  expect(anchor?.getAttribute('href')).toBe('/');
  expect(anchor?.getAttribute('aria-label')).toBe('Home');
  expect(anchor?.textContent).toBe('logo');
  unmount();
});
