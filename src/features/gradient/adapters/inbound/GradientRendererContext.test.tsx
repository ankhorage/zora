import { expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const browser = new Window();
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  ShadowRoot: browser.ShadowRoot,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

const surfaceRenderers: unknown[] = [];

await mock.module('@ankhorage/surface/gradient-renderer-provider', () => ({
  GradientRendererProvider: ({
    children,
    renderer,
  }: React.PropsWithChildren<{ renderer: unknown }>) => {
    surfaceRenderers.push(renderer);
    return children;
  },
}));

const { GradientRendererProvider, useGradientRenderer } = await import('./GradientRendererContext');

test('forwards the host renderer to Surface so View gradient layers share it', () => {
  const renderer = ({ children }: React.PropsWithChildren) => <div>{children}</div>;
  const resolved: unknown[] = [];

  function Probe() {
    resolved.push(useGradientRenderer());
    return null;
  }

  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);

  act(() => {
    root.render(
      <GradientRendererProvider renderer={renderer}>
        <Probe />
      </GradientRendererProvider>,
    );
  });

  expect(surfaceRenderers).toContain(renderer);
  expect(resolved).toEqual([renderer]);

  act(() => {
    root.unmount();
  });
});
