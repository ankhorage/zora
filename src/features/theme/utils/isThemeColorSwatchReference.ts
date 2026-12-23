import { COLOR_SWATCH_STEPS } from '@ankhorage/color-theory';
import type { ThemeColorSwatchReference } from '@ankhorage/contracts';
import { isRecord } from '@ankhorage/utility/object';

/***
 * Recognizes the Contracts swatch reference shape in untyped recipe, row, and platform values.
 * Whether the named swatch exists stays with Surface, which rejects unknown names when it paints.
 */
export function isThemeColorSwatchReference(value: unknown): value is ThemeColorSwatchReference {
  if (!isRecord(value) || typeof value.color !== 'string') return false;
  const { alpha, step } = value;
  return (
    COLOR_SWATCH_STEPS.some((candidate) => candidate === step) &&
    (alpha === undefined || (typeof alpha === 'number' && alpha >= 0 && alpha <= 1))
  );
}
