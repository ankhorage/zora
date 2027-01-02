import type { DataTableFilterState } from '../../../types/data-table';

/*** Replaces one column's selected values and drops the column when none remain. */
export function updateDataTableFilters(
  filters: DataTableFilterState,
  columnId: string,
  values: readonly string[],
): DataTableFilterState {
  const others = Object.entries(filters).filter(([id]) => id !== columnId);
  return Object.fromEntries(values.length === 0 ? others : [...others, [columnId, values]]);
}
