import { SURFACE_COLORS } from '@ankhorage/surface/color';

import type { ZoraColorValue } from '../../../types/theme';

import { isThemeColorSwatchReference } from './isThemeColorSwatchReference';

/*** Reads an untyped value as a semantic role or swatch reference, or nothing. */
export function readZoraColorValue(value: unknown): undefined | ZoraColorValue {
  if (isThemeColorSwatchReference(value)) return value;
  return SURFACE_COLORS.find((color) => color === value);
}
