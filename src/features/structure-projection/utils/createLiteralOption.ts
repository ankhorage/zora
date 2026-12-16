import type { StructureLiteralValue } from '@ankhorage/structure';

/*** Stable option text for one enum literal; null is shown as the word null. */
export function createLiteralOption(value: StructureLiteralValue): {
  readonly label: string;
  readonly value: string;
} {
  return { label: String(value), value: String(value) };
}
