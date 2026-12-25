import type { SurfaceTheme } from '@ankhorage/surface';

import type { ProgressBarProps } from '../../../types/progress';
import { resolveTextVariantRecipe } from '../../typography/utils/resolveTextVariantRecipe';
import { PROGRESS_BAR_BORDER_WIDTH, PROGRESS_BAR_HEIGHTS } from '../constants/progressBar';

/***
 * Resolve the outer ProgressBar height in pixels without mounting React. An inside label raises the
 * size height to the canonical label typography plus the track border.
 */
export function resolveProgressBarHeight({
  theme,
  size = 'm',
  label,
}: ResolveProgressBarHeightInput): number {
  const height = resolveSizeHeight(size);
  if (label === undefined) return height;

  const { fontSize, lineHeight } = resolveTextVariantRecipe(theme, 'label', 'base');
  return Math.max(height, Math.max(fontSize, lineHeight) + 2 * PROGRESS_BAR_BORDER_WIDTH);
}

interface ResolveProgressBarHeightInput extends Pick<ProgressBarProps, 'label' | 'size'> {
  readonly theme: SurfaceTheme;
}

/*** Resolve the compact bar height for the selected control size. */
function resolveSizeHeight(size: NonNullable<ProgressBarProps['size']>): number {
  switch (size) {
    case 's':
      return PROGRESS_BAR_HEIGHTS.s;
    case 'm':
      return PROGRESS_BAR_HEIGHTS.m;
    case 'l':
    default:
      return PROGRESS_BAR_HEIGHTS.l;
  }
}
