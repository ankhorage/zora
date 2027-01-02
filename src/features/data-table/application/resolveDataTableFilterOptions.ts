import type {
  DataTableCellSpec,
  DataTableColumn,
  DataTableFilterOption,
  DataTableValueLabels,
} from '../../../types/data-table';
import { resolveDataTableFilterValue } from '../utils/resolveDataTableFilterValue';
import { resolveDataTableValueLabel } from '../utils/resolveDataTableValueLabel';

/*** Returns the supplied filter choices, or the distinct row values in first-appearance order. */
export function resolveDataTableFilterOptions<TRow extends object>(
  column: DataTableColumn<TRow>,
  rows: readonly TRow[],
): readonly DataTableFilterOption[] {
  if (column.filterOptions) return column.filterOptions;
  const { accessor, cell } = column;
  if (accessor === undefined) return [];
  const labels = resolveCellLabels(cell, String(accessor));

  return [
    ...new Set(rows.map((row) => resolveDataTableFilterValue(Reflect.get(row, accessor)))),
  ].map((value) => ({
    label: resolveDataTableValueLabel(value, labels) ?? (value === '' ? '—' : value),
    value,
  }));
}

/*** Reuses the display labels of a cell that presents the filtered field. */
function resolveCellLabels<TRow extends object>(
  cell: DataTableCellSpec<TRow> | undefined,
  field: string,
): DataTableValueLabels | undefined {
  switch (cell?.kind) {
    case 'badge':
      return cell.label === field ? cell.labels : undefined;
    case 'icon':
    case 'text':
      return cell.value === field ? cell.labels : undefined;
    default:
      return undefined;
  }
}
