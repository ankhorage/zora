import type { ProgressRingGradient } from '../../../types/progress';
import { readZoraColorValue } from '../../theme/utils/readZoraColorValue';

/***
 * Reads an untyped manifest value as a renderable ring gradient, or nothing so the ring keeps its
 * solid color.
 */
export function readProgressRingGradient(value: unknown): ProgressRingGradient | undefined {
  if (typeof value !== 'object' || value === null) return undefined;

  const { colors, locations } = value as { colors?: unknown; locations?: unknown };
  if (!Array.isArray(colors)) return undefined;

  const [first, second, ...rest] = colors.map(readZoraColorValue);
  if (first === undefined || second === undefined || !rest.every((color) => color !== undefined)) {
    return undefined;
  }

  const stops: ProgressRingGradient['colors'] = [first, second, ...rest];
  if (locations === undefined) return { colors: stops };

  return isLocations(locations, stops.length) ? { colors: stops, locations } : undefined;
}

/*** Requires one finite position per color, ascending within the zero-to-one range. */
function isLocations(
  value: unknown,
  length: number,
): value is NonNullable<ProgressRingGradient['locations']> {
  return (
    Array.isArray(value) &&
    value.length === length &&
    value.every(
      (location: unknown, index) =>
        typeof location === 'number' &&
        location >= (index === 0 ? 0 : (value[index - 1] as number)) &&
        location <= 1,
    )
  );
}
