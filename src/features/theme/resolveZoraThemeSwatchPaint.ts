import type { ZoraComputedTheme, ZoraThemeMode } from '#zora/types/themeNode';

import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import { resolvePaint } from './utils/resolvePaint';

/*** Resolve an authored swatch against the compiled theme's canonical Surface mode. */
export function resolveZoraThemeSwatchPaint(
  theme: ZoraComputedTheme,
  mode: ZoraThemeMode,
  reference: ThemeColorSwatchReference,
): string {
  const surfaceTheme = mode === 'light' ? theme.light.surfaceTheme : theme.dark.surfaceTheme;
  return resolvePaint<never>(surfaceTheme, reference);
}
