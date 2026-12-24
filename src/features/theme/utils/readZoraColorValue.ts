import { SURFACE_COLORS } from '@ankhorage/surface/color';
import { isSwatchReference } from '@ankhorage/surface/theme';

import type { ZoraColorValue } from '../../../types/theme';

/*** Reads an untyped value as a semantic role or swatch reference, or nothing. */
export function readZoraColorValue(value: unknown): undefined | ZoraColorValue {
  if (isSwatchReference(value)) return value;
  return SURFACE_COLORS.find((color) => color === value);
}
