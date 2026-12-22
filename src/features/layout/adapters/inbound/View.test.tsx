// Renders the real ZORA View over the canonical Surface View through react-native-web in a private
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
const { GradientRendererProvider } =
  await import('../../../gradient/adapters/inbound/GradientRendererContext');
const { View } = await import('./View');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

test('image and gradient background layers reach Surface and the host gradient renderer', () => {
  const gradientProps: Record<string, unknown>[] = [];
  const renderer = ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
    gradientProps.push(props);
    return <div data-testid="gradient">{children}</div>;
  };

  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);

  act(() => {
    root.render(
      <ThemeProvider>
        <GradientRendererProvider renderer={renderer as never}>
          <View
            backgroundLayers={[
              { type: 'image', source: 'https://example.test/hero.png', fit: 'contain' },
              {
                type: 'gradient',
                colors: ['#112233', '#445566', '#778899'],
                locations: [0, 0.5, 1],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 1 },
              },
            ]}
          >
            <span>content</span>
          </View>
        </GradientRendererProvider>
      </ThemeProvider>,
    );
  });

  const image = container.querySelector('img');
  expect(image?.getAttribute('src')).toBe('https://example.test/hero.png');
  expect(container.textContent).toContain('content');
  expect(gradientProps).toHaveLength(1);
  expect(gradientProps[0]).toMatchObject({
    colors: ['#112233', '#445566', '#778899'],
    locations: [0, 0.5, 1],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  });

  act(() => {
    root.unmount();
  });
});

test('malformed gradient layers are dropped before Surface and do not crash rendering', () => {
  const gradientProps: Record<string, unknown>[] = [];
  const renderer = ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
    gradientProps.push(props);
    return <div>{children}</div>;
  };

  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);

  act(() => {
    root.render(
      <ThemeProvider>
        <GradientRendererProvider renderer={renderer as never}>
          <View
            backgroundLayers={
              [
                { type: 'gradient' },
                { type: 'gradient', colors: ['#112233'] },
                { type: 'gradient', colors: ['#112233', '#445566'] },
              ] as never
            }
          >
            <span>content</span>
          </View>
        </GradientRendererProvider>
      </ThemeProvider>,
    );
  });

  expect(container.textContent).toContain('content');
  expect(gradientProps).toHaveLength(1);
  expect(gradientProps[0]).toMatchObject({ colors: ['#112233', '#445566'] });

  act(() => {
    root.unmount();
  });
});

test('renders View content by default without a responsive visibility condition', () => {
  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);

  act(() => {
    root.render(
      <ThemeProvider>
        <View>
          <button type="button">Always visible</button>
        </View>
      </ThemeProvider>,
    );
  });

  expect(container.querySelector('button')?.textContent).toBe('Always visible');
  act(() => {
    root.unmount();
  });
});
