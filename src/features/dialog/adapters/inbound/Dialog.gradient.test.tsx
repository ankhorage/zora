import { expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

const browser = new Window();
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  ShadowRoot: browser.ShadowRoot,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

const portal = { root: undefined as Root | undefined };
const modalRequests: { transparent?: boolean; onRequestClose?: () => void }[] = [];
const backdropRequests: { onPress?: () => void }[] = [];

await mock.module('@ankhorage/surface', () => ({
  GradientRendererProvider: ({ children }: React.PropsWithChildren) => children,
  Button: ({ children }: React.PropsWithChildren) => <button>{children}</button>,
  Modal: ({ children }: React.PropsWithChildren) => {
    React.useEffect(() => {
      portal.root?.render(children);
      return () => portal.root?.render(null);
    }, [children]);
    return null;
  },
  Popover: ({ children }: React.PropsWithChildren) => {
    React.useEffect(() => {
      portal.root?.render(children);
      return () => portal.root?.render(null);
    }, [children]);
    return null;
  },
  Divider: () => <hr />,
  Grid: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ThemeScope: ({ children }: React.PropsWithChildren) => children,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  resolveResponsive: () => undefined,
  useResponsiveRuntime: () => undefined,
  useTheme: () => ({
    colors: {},
    config: {},
    radii: {},
    shadows: {},
    spacing: {},
    typography: { headings: {}, sizes: {}, weights: {} },
  }),
}));

await mock.module('@ankhorage/surface/gradient-renderer-provider', () => ({
  GradientRendererProvider: ({ children }: React.PropsWithChildren) => children,
}));

await mock.module('@ankhorage/surface/modal', () => ({
  Modal: ({
    children,
    onRequestClose,
    transparent,
  }: React.PropsWithChildren<{ transparent?: boolean; onRequestClose?: () => void }>) => {
    modalRequests.push({ onRequestClose, transparent });
    React.useEffect(() => {
      portal.root?.render(children);
      return () => portal.root?.render(null);
    }, [children]);
    return null;
  },
}));

await mock.module('@ankhorage/surface/popover', () => ({
  Popover: ({ children }: React.PropsWithChildren) => {
    React.useEffect(() => {
      portal.root?.render(children);
      return () => portal.root?.render(null);
    }, [children]);
    return null;
  },
}));

await mock.module('@ankhorage/surface/view', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('react-native', () => ({
  Platform: { OS: 'web' },
  Pressable: ({ onPress }: { onPress?: () => void }) => {
    backdropRequests.push({ onPress });
    return <button onClick={onPress} />;
  },
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

const [{ Dialog }, { Popover }, { GradientRendererProvider, useGradientRenderer }] =
  await Promise.all([
    import('./Dialog'),
    import('../../../popover/adapters/inbound/Popover'),
    import('../../../gradient/adapters/inbound/GradientRendererContext'),
  ]);

const renderer = () => null;

/*** Reads the renderer in content that Surface has detached into its overlay host. */
function GradientProbe() {
  return (
    <output data-testid="gradient-probe">
      {useGradientRenderer() === renderer ? 'ready' : 'lost'}
    </output>
  );
}

test('preserves an injected gradient renderer in detached Dialog content', async () => {
  const host = browser.document.createElement('div');
  const portalHost = browser.document.createElement('div');
  browser.document.body.append(host, portalHost);
  const root = createRoot(host);
  portal.root = createRoot(portalHost);

  try {
    await act(async () => {
      root.render(
        <GradientRendererProvider renderer={renderer}>
          <Dialog visible>
            <GradientProbe />
          </Dialog>
        </GradientRendererProvider>,
      );
      await Promise.resolve();
    });

    expect(portalHost.querySelector('[data-testid="gradient-probe"]')?.textContent).toBe('ready');
  } finally {
    act(() => {
      root.unmount();
      portal.root?.unmount();
      portal.root = undefined;
    });
    host.remove();
    portalHost.remove();
  }
});

test('preserves Dialog dismissal policy through the React Native Modal boundary', async () => {
  const host = browser.document.createElement('div');
  const portalHost = browser.document.createElement('div');
  const root = createRoot(host);
  const portalRoot = createRoot(portalHost);
  const dismissals: string[] = [];
  modalRequests.splice(0, modalRequests.length);
  backdropRequests.splice(0, backdropRequests.length);
  browser.document.body.append(host, portalHost);
  portal.root = portalRoot;

  try {
    await act(async () => {
      root.render(<Dialog visible onDismiss={() => dismissals.push('enabled')} />);
      await Promise.resolve();
    });
    const enabledRequest = modalRequests.at(-1)?.onRequestClose;
    enabledRequest?.();
    expect(dismissals).toEqual(['enabled']);
    expect(modalRequests.at(-1)?.transparent).toBe(true);
    backdropRequests.at(-1)?.onPress?.();
    expect(dismissals).toEqual(['enabled', 'enabled']);

    await act(async () => {
      root.render(
        <Dialog visible closeOnBackdrop={false} onDismiss={() => dismissals.push('closed')} />,
      );
      await Promise.resolve();
    });
    const closedBackdropRequest = modalRequests.at(-1)?.onRequestClose;
    closedBackdropRequest?.();
    expect(dismissals).toEqual(['enabled', 'enabled', 'closed']);
    expect(backdropRequests.at(-1)?.onPress).toBeUndefined();

    await act(async () => {
      root.render(
        <Dialog visible interactionPolicy="passive" onDismiss={() => dismissals.push('passive')} />,
      );
      await Promise.resolve();
    });
    expect(modalRequests.at(-1)?.onRequestClose).toBeUndefined();
    expect(backdropRequests.at(-1)?.onPress).toBeUndefined();
    expect(dismissals).toEqual(['enabled', 'enabled', 'closed']);
  } finally {
    act(() => {
      root.unmount();
      portalRoot.unmount();
      portal.root = undefined;
    });
    host.remove();
    portalHost.remove();
  }
});

test('preserves an injected gradient renderer in detached Popover content', async () => {
  const host = browser.document.createElement('div');
  const portalHost = browser.document.createElement('div');
  browser.document.body.append(host, portalHost);
  const root = createRoot(host);
  portal.root = createRoot(portalHost);

  try {
    await act(async () => {
      root.render(
        <GradientRendererProvider renderer={renderer}>
          <Popover anchor={() => null}>
            <GradientProbe />
          </Popover>
        </GradientRendererProvider>,
      );
      await Promise.resolve();
    });

    expect(portalHost.querySelector('[data-testid="gradient-probe"]')?.textContent).toBe('ready');
  } finally {
    act(() => {
      root.unmount();
      portal.root?.unmount();
      portal.root = undefined;
    });
    host.remove();
    portalHost.remove();
  }
});
