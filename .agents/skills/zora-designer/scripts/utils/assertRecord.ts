import { isRecord } from './isRecord.ts';

/*** Require an object-shaped input field without accepting arrays. */
export function assertRecord(
  value: unknown,
  label: string,
): asserts value is Record<string, unknown> {
  if (!isRecord(value)) throw new Error(`${label} must be an object.`);
}
