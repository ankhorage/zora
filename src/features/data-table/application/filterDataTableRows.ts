import type { DataTableColumn, DataTableFilterState } from '../../../types/data-table';
import { resolveDataTableFilterValue } from '../utils/resolveDataTableFilterValue';

/*** Keeps the entries that match one selected value of every filtered column. */
export function filterDataTableRows<TRow extends object, TEntry extends { readonly row: TRow }>(
  entries: readonly TEntry[],
  columns: readonly DataTableColumn<TRow>[],
  filters: DataTableFilterState,
): readonly TEntry[] {
  const active = columns.flatMap((column) => {
    const { accessor } = column;
    const values = Object.entries(filters).find(([columnId]) => columnId === column.id)?.[1];
    return column.filterable && accessor !== undefined && values && values.length > 0
      ? [{ accessor, values: new Set(values) }]
      : [];
  });

  return active.length === 0
    ? entries
    : entries.filter(({ row }) =>
        active.every(({ accessor, values }) =>
          values.has(resolveDataTableFilterValue(Reflect.get(row, accessor))),
        ),
      );
}
