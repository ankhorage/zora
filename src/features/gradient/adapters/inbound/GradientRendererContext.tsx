import React, { createContext, use } from 'react';

import { GradientRendererProvider as SurfaceGradientRendererProvider } from '@ankhorage/surface/gradient-renderer-provider';

import type { GradientRenderer, GradientRendererProviderProps } from '../../../../types/gradient';

const GradientRendererContext = createContext<GradientRenderer | null>(null);

/***
 * Supplies the host-owned renderer used by `Gradient` and View gradient background layers.
 *
 * Expo apps can adapt `expo-linear-gradient` here, while standalone React
 * Native hosts can inject another compatible implementation. The renderer is
 * forwarded to the Surface foundation so there is a single gradient painter.
 */
export function GradientRendererProvider({ children, renderer }: GradientRendererProviderProps) {
  return (
    <GradientRendererContext value={renderer}>
      <SurfaceGradientRendererProvider renderer={renderer}>
        {children}
      </SurfaceGradientRendererProvider>
    </GradientRendererContext>
  );
}

/*** Resolves the optional host-owned renderer while composing a portal boundary. */
export function useOptionalGradientRenderer(): GradientRenderer | undefined {
  return use(GradientRendererContext) ?? undefined;
}

/*** Resolves the host-owned gradient renderer for a Gradient instance. */
export function useGradientRenderer(): GradientRenderer {
  const renderer = useOptionalGradientRenderer();

  if (!renderer) {
    throw new Error(
      'Gradient requires a renderer. Wrap the app in GradientRendererProvider with a platform-compatible gradient implementation.',
    );
  }

  return renderer;
}
