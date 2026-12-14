import { clamp } from '@ankhorage/utility/number';

/*** Clamp one game presentation coordinate to the inclusive field-percentage range. */
export function clampGamePercentage(value: number): number {
  return clamp(value, 0, 100);
}
