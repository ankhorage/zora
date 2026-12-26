import type { DataTableValueLabels } from '../../../types/data-table';

import { resolveDataTableValueEntry } from './resolveDataTableValueEntry';

/*** Looks up the display label declared under a scalar row value's exact own key. */
export function resolveDataTableValueLabel(
  value: unknown,
  labels: DataTableValueLabels | undefined,
): string | undefined {
  const label: unknown = resolveDataTableValueEntry(value, labels);
  return typeof label === 'string' ? label : undefined;
}
