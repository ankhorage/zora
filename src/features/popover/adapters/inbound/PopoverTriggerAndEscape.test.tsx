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

const variants: (string | undefined)[] = [];
const layers: { active: boolean; close?: () => void } = { active: false };
const environment = { breakpoint: 'lg' };

await mock.module('react-native', () => ({
  BackHandler: { addEventListener: () => ({ remove: () => undefined }) },
  Platform: { OS: 'web' },
  useWindowDimensions: () => ({ height: 800, width: 400 }),
}));
await mock.module('@ankhorage/surface/use-breakpoint', () => ({
  useBreakpoint: () => environment.breakpoint,
}));
await mock.module('@ankhorage/surface/use-escape-layer', () => ({
  useEscapeLayer: (active: boolean, close: () => void) => Object.assign(layers, { active, close }),
}));
await mock.module('@ankhorage/surface/button', () => ({
  Button: ({
    children,
    onPress,
    variant,
  }: React.PropsWithChildren<{ variant?: string; onPress: () => void }>) => {
    variants.push(variant);
    return <button onClick={onPress}>{children}</button>;
  },
}));
await mock.module('@ankhorage/surface/popover', () => ({
  Popover: ({ anchor }: PopoverProps) =>
    anchor?.({ close: () => undefined, open: false, toggle: () => undefined }),
}));
await mock.module('../../../button/public', () => ({
  IconButton: ({ variant }: { variant?: string }) => {
    variants.push(variant);
    return <button />;
  },
}));
await mock.module('../../../bottom-sheet/public', () => ({
  BottomSheetScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  useBottomSheet: () => ({ dismiss: () => undefined, present: () => undefined }),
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
const { PopoverSheetContext } = await import('../../composition/PopoverSheetContext');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Renders one element and flushes its React updates. */
async function render(element: React.ReactNode) {
  const host = document.createElement('div');
  const root = createRoot(host);
  await act(() => {
    root.render(element);
    return Promise.resolve();
  });
  return { host, unmount: () => act(() => Promise.resolve(root.unmount())) };
}

test('passes the trigger variant to text and icon triggers and keeps their defaults', async () => {
  environment.breakpoint = 'lg';
  for (const triggerVariant of [undefined, 'outline'] as const) {
    for (const triggerIcon of [undefined, { name: 'options-outline' }] as const) {
      variants.length = 0;
      const view = await render(
        <Popover
          triggerIcon={triggerIcon}
          triggerLabel="Workspace"
          triggerVariant={triggerVariant}
        />,
      );
      expect(variants.at(-1)).toBe(triggerVariant);
      await view.unmount();
    }
  }
});

test('claims Escape only for content expanded inside a sheet and closes just that content', async () => {
  environment.breakpoint = 'base';
  const changes: boolean[] = [];
  const view = await render(
    <PopoverSheetContext value>
      <Popover
        defaultOpen
        presentation="responsive"
        triggerLabel="Repositories"
        onOpenChange={(open) => changes.push(open)}
      >
        <span>Content</span>
      </Popover>
    </PopoverSheetContext>,
  );

  expect(layers.active).toBe(true);
  await act(() => Promise.resolve(layers.close?.()));
  expect(changes).toEqual([false]);
  expect(layers.active).toBe(false);
  expect(view.host.textContent).toBe('Repositories');
  await view.unmount();

  const outside = await render(<Popover defaultOpen triggerLabel="Repositories" />);
  expect(layers.active).toBe(false);
  await outside.unmount();
});
