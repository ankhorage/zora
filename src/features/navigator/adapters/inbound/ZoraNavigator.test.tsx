import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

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

await mock.module('react-native', () => ({
  Image: ({ source }: { source: unknown }) => <img alt="" data-source={String(source)} />,
}));
await mock.module('@ankhorage/surface/tooltip', () => ({
  Tooltip: ({ children, content }: React.PropsWithChildren<{ content?: React.ReactNode }>) => (
    <span data-tooltip={typeof content === 'string' ? content : undefined}>{children}</span>
  ),
}));
await mock.module('../../../icon/public', () => ({
  Icon: ({ name }: { name: string }) => <span data-icon={name} />,
}));
await mock.module('../../../layout/public', () => ({
  View: ({
    children,
    direction,
    testID,
  }: React.PropsWithChildren<{ direction?: string; testID?: string }>) => (
    <div data-direction={direction} data-testid={testID}>
      {children}
    </div>
  ),
}));
await mock.module('../../../pressable/public', () => ({
  Pressable: ({
    accessibilityLabel,
    accessibilityRole,
    accessibilityState,
    children,
    disabled,
    onPress,
    testID,
  }: React.PropsWithChildren<{
    accessibilityLabel?: string;
    accessibilityRole?: string;
    accessibilityState?: { disabled: boolean; selected: boolean };
    disabled?: boolean;
    testID?: string;
    onPress?: () => void;
  }>) => (
    <button
      aria-label={accessibilityLabel}
      aria-selected={accessibilityState?.selected}
      data-role={accessibilityRole}
      data-testid={testID}
      disabled={disabled}
      onClick={onPress}
    >
      {children}
    </button>
  ),
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({
    theme: {
      semantics: {
        neutral: { divider: '#999999', surface: '#eeeeee' },
        selection: { background: '#123456' },
      },
    },
  }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { ZoraNavigator } = await import('./ZoraNavigator');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Render the ZORA presentation with Navigator's route bindings and return observable calls. */
function createNavigatorProps({
  collapsed = false,
  orientation = 'vertical',
  presentation,
}: {
  presentation: 'bottom' | 'rail' | 'sidebar' | 'top';
  collapsed?: boolean;
  orientation?: 'horizontal' | 'vertical';
}) {
  const presses = { dashboard: 0, library: 0, toggle: 0 };
  const renderCalls: string[] = [];
  const routes = [
    {
      href: '/dashboard',
      icon: { name: 'home-outline' },
      label: 'Dashboard',
      name: 'dashboard',
      visible: true,
    },
    {
      href: '/library',
      icon: { name: 'book-outline' },
      label: 'Library',
      name: 'library',
      visible: true,
    },
  ] as const;

  return {
    presses,
    props: {
      orientation,
      presentation,
      renderItem: (route: (typeof routes)[number], render: (item: never) => React.ReactNode) => {
        renderCalls.push(route.name);
        return render({
          ...route,
          accessibilityState: {
            disabled: route.name === 'library',
            selected: route.name === 'dashboard',
          },
          active: route.name === 'dashboard',
          badge: route.name === 'dashboard' ? <span>3</span> : undefined,
          disabled: route.name === 'library',
          onPress: () => {
            presses[route.name] += 1;
          },
        } as never);
      },
      routes,
      sidebarCollapse:
        presentation === 'sidebar'
          ? {
              collapsed,
              requestToggle: () => {
                presses.toggle += 1;
              },
            }
          : undefined,
      testID: 'navigator',
    },
    renderCalls,
  };
}

/*** Mount a navigator presentation into an isolated DOM host. */
async function renderNavigator(props: React.ComponentProps<typeof ZoraNavigator>) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(() => Promise.resolve().then(() => root.render(<ZoraNavigator {...props} />)));
  return { host, root };
}

/*** Unmount the presentation and remove its isolated DOM host. */
async function disposeNavigator({ host, root }: Awaited<ReturnType<typeof renderNavigator>>) {
  await act(() => Promise.resolve().then(() => root.unmount()));
  host.remove();
}

test('renders every Navigator presentation from its supplied bindings', async () => {
  for (const presentation of ['sidebar', 'rail', 'top', 'bottom'] as const) {
    const { props, renderCalls } = createNavigatorProps({ presentation });
    const mounted = await renderNavigator(props);

    try {
      expect(renderCalls).toEqual(['dashboard', 'library']);
      expect(mounted.host.querySelector('[data-icon="home-outline"]')).not.toBeNull();
      expect(mounted.host.textContent).toContain('3');
      if (presentation === 'rail') {
        expect(mounted.host.textContent).not.toContain('Dashboard');
        expect(mounted.host.querySelector('[data-tooltip="Dashboard"]')).not.toBeNull();
      } else {
        expect(mounted.host.textContent).toContain('Dashboard');
        expect(mounted.host.textContent).toContain('Library');
      }
    } finally {
      await disposeNavigator(mounted);
    }
  }
});

test('uses Navigator orientation and controlled collapse without sizing the owned panel', async () => {
  const { presses, props } = createNavigatorProps({
    collapsed: true,
    orientation: 'horizontal',
    presentation: 'sidebar',
  });
  const mounted = await renderNavigator(props);

  try {
    expect(
      mounted.host.querySelector('[data-testid="navigator"]')?.getAttribute('data-direction'),
    ).toBe('row');
    expect(
      mounted.host.querySelector('[data-testid="navigator"]')?.getAttribute('style'),
    ).toBeNull();
    expect(mounted.host.textContent).not.toContain('Dashboard');
    expect(mounted.host.querySelector('[aria-label="Dashboard"]')).not.toBeNull();
    expect(mounted.host.querySelector('[data-tooltip="Dashboard"]')).not.toBeNull();

    mounted.host.querySelector<HTMLButtonElement>('[aria-label="Expand navigation"]')?.click();
    expect(presses.toggle).toBe(1);
  } finally {
    await disposeNavigator(mounted);
  }
});

test('preserves Navigator tab semantics and delegates only enabled actions', async () => {
  const { presses, props } = createNavigatorProps({ presentation: 'top' });
  const mounted = await renderNavigator(props);

  try {
    const dashboard = mounted.host.querySelector<HTMLButtonElement>('[aria-label="Dashboard"]');
    const library = mounted.host.querySelector<HTMLButtonElement>('[aria-label="Library"]');

    expect(dashboard?.getAttribute('data-role')).toBe('tab');
    expect(dashboard?.getAttribute('aria-selected')).toBe('true');
    expect(library?.disabled).toBe(true);
    dashboard?.click();
    library?.click();
    expect(presses).toMatchObject({ dashboard: 1, library: 0 });
  } finally {
    await disposeNavigator(mounted);
  }
});

test('renders optional artwork only behind left-side presentations', async () => {
  for (const presentation of ['sidebar', 'rail', 'top', 'bottom'] as const) {
    const { props } = createNavigatorProps({ presentation });
    const mounted = await renderNavigator({ ...props, sidebarBackground: 'navigation.png' });

    try {
      expect(mounted.host.querySelectorAll('img')).toHaveLength(
        presentation === 'sidebar' || presentation === 'rail' ? 1 : 0,
      );
    } finally {
      await disposeNavigator(mounted);
    }
  }
});
