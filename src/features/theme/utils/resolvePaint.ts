import type { ThemeColorSwatchReference } from '@ankhorage/contracts';
import { isSwatchReference, resolveTextColor, type SurfaceTheme } from '@ankhorage/surface/theme';

/***
 * Turns a swatch reference into its exact Surface paint before it reaches a React Native or DOM
 * style. Every other paint value is passed through unchanged.
 */
export function resolvePaint<TPaint>(
  theme: SurfaceTheme,
  paint: ThemeColorSwatchReference | TPaint,
): string | TPaint {
  return isSwatchReference(paint) ? resolveTextColor(theme, 'default', paint) : paint;
}
