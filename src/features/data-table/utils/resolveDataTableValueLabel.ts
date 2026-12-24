import type { DataTableValueLabels } from '../../../types/data-table';

/*** Looks up the display label declared under a scalar row value's exact own key. */
export function resolveDataTableValueLabel(
  value: unknown,
  labels: DataTableValueLabels | undefined,
): string | undefined {
  if (labels === undefined) return undefined;
  if (typeof value !== 'string' && typeof value !== 'number' && typeof value !== 'boolean') {
    return undefined;
  }

  const label: unknown = Object.getOwnPropertyDescriptor(labels, String(value))?.value;
  return typeof label === 'string' ? label : undefined;
}
