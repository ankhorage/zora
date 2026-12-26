import { formatRgb, interpolate } from '@ankhorage/color-theory/culori';

import type { GradientLocations } from '../../../types/gradient';

/***
 * Samples one paint per filled ring segment, so the first and last segments carry the outer stops of
 * the gradient at any value.
 */
export function resolveProgressRingSegmentPaints({
  locations,
  paints,
  segmentCount,
}: {
  paints: readonly string[];
  segmentCount: number;
  locations?: GradientLocations;
}): string[] {
  const sample = interpolate(
    paints.map((paint, index) => {
      const location = locations?.at(index);
      return location === undefined ? paint : [paint, location];
    }),
    'rgb',
  );
  const lastIndex = Math.max(1, segmentCount - 1);

  return Array.from({ length: segmentCount }, (_, index) => formatRgb(sample(index / lastIndex)));
}
