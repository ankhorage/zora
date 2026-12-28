// Renders the real ZORA Heading, Text, and Link through react-native-web in a private happy-dom
// window. The module mock is process-wide in Bun, so this file relies on the repository's
// `bun test --isolate` script; DOM globals are restored in afterAll.
import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { ThemeConfig } from '@ankhorage/contracts';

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
const { Heading } = await import('./adapters/inbound/Heading');
const { Text } = await import('./adapters/inbound/Text');
const { Link } = await import('../link/adapters/inbound/Link.web');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Renders one element in a ZORA theme and returns the DOM container for style assertions. */
function renderInTheme(element: React.ReactElement, initialConfig?: Partial<ThemeConfig>) {
  const container = browser.document.createElement('div');
  browser.document.body.appendChild(container);
  const root = createRoot(container as unknown as Element);
  act(() => {
    root.render(<ThemeProvider initialConfig={initialConfig}>{element}</ThemeProvider>);
  });
  return {
    container,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
}

test('Heading preserves absolute web typography and React Native Web heading defaults', () => {
  const { container, unmount } = renderInTheme(<Heading level={5} text="Heading" />);

  const heading = container.querySelector('h5') as HTMLElement;
  expect(heading.style.fontFamily).toBe(
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  );
  expect(heading.style.lineHeight).toBe('22px');
  expect(heading.style.margin).toBe('0px');
  unmount();
});

test('Heading preserves custom typography tokens as absolute web values', () => {
  const { container, unmount } = renderInTheme(<Heading level={5} text="Heading" />, {
    tokens: {
      typography: {
        headings: {
          5: { lineHeight: 27, size: 19, weight: 'bold' },
        },
      },
    },
  });

  const heading = container.querySelector('h5') as HTMLElement;
  expect(heading.style.fontSize).toBe('19px');
  expect(heading.style.fontWeight).toBe('700');
  expect(heading.style.lineHeight).toBe('27px');
  unmount();
});

test('Heading keeps one semantic header with inherited and overridden Text segments', () => {
  const { container, unmount } = renderInTheme(
    <Heading level={1}>
      <Text testID="plain" text={'About me\n'} />
      <Text testID="detail" text="Technician" variant="body" weight="regular" />
    </Heading>,
  );

  const headings = container.querySelectorAll('h1');
  expect(headings.length).toBe(1);
  const heading = headings[0] as unknown as HTMLElement;
  expect(heading.textContent).toBe('About me\nTechnician');
  expect(browser.getComputedStyle(heading as never).whiteSpace).toBe('pre-line');
  expect(heading.querySelectorAll('div').length).toBe(0);

  const plain = container.querySelector('[data-testid="plain"]') as HTMLElement;
  const detail = container.querySelector('[data-testid="detail"]') as HTMLElement;
  expect(plain.style.fontSize).toBe('');
  expect(plain.style.fontFamily).toBe('');
  expect(plain.style.fontWeight).toBe('');
  expect(plain.style.color).toBe('');
  expect(detail.style.fontSize).toBe('16px');
  expect(detail.style.fontWeight).toBe('400');
  expect(detail.style.color).toBe('');
  unmount();
});

test('Text outside a Heading keeps its own body typography', () => {
  const { container, unmount } = renderInTheme(<Text testID="copy" text="Copy" />);

  const copy = container.querySelector('[data-testid="copy"]') as HTMLElement;
  expect(copy.style.fontSize).toBe('16px');
  expect(copy.style.color).not.toBe('');
  unmount();
});

test('Heading keeps a navigating Link segment inside its semantic heading', () => {
  const { container, unmount } = renderInTheme(
    <Heading level={2}>
      <Text text="Read " />
      <Link href="/journal">the journal</Link>
    </Heading>,
  );

  const heading = container.querySelector('h2') as HTMLElement;
  const link = heading.querySelector('a');
  if (link === null) throw new Error('Expected the Heading Link segment to render an anchor.');
  expect(heading.textContent).toBe('Read the journal');
  expect(link.getAttribute('href')).toBe('/journal');
  expect(link.querySelector('div')).toBeNull();
  expect((link.querySelector('span') as HTMLElement).style.fontFamily).toBe('');
  unmount();
});
