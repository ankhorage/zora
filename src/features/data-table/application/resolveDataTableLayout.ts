import type { DataTableColumn } from '../../../types/data-table';
import {
  DATA_TABLE_ACTIONS_WIDTH,
  DATA_TABLE_FLEXIBLE_COLUMN_BASIS,
  DATA_TABLE_SELECTION_WIDTH,
} from '../constants/layout';

/** Resolved pixel width of one DataTable column inside the shared GridView world. */
interface DataTableColumnLayout {
  readonly id: string;
  readonly width: number;
}

/** Resolved horizontal geometry shared by the table header and every virtualized row. */
export interface DataTableLayout {
  readonly columns: readonly DataTableColumnLayout[];
  readonly contentWidth: number;
  readonly viewportWidth: number;
}

/*** Distributes the measured container width across fixed and flexible DataTable columns. */
export function resolveDataTableLayout<TRow extends object>({
  columns,
  containerWidth,
  hasActions,
  hasSelection,
}: {
  columns: readonly DataTableColumn<TRow>[];
  containerWidth: number | undefined;
  hasActions: boolean;
  hasSelection: boolean;
}): DataTableLayout {
  const reserved =
    (hasSelection ? DATA_TABLE_SELECTION_WIDTH : 0) + (hasActions ? DATA_TABLE_ACTIONS_WIDTH : 0);
  const bases = columns.map(
    (column) => column.width ?? column.minWidth ?? DATA_TABLE_FLEXIBLE_COLUMN_BASIS,
  );
  const basisTotal = reserved + bases.reduce((sum, basis) => sum + basis, 0);
  const flexibleCount = columns.filter((column) => column.width === undefined).length;
  const extra =
    containerWidth !== undefined && flexibleCount > 0
      ? Math.max(0, containerWidth - basisTotal) / flexibleCount
      : 0;
  const resolved = columns.map((column, index) => ({
    id: column.id,
    width:
      (bases.at(index) ?? DATA_TABLE_FLEXIBLE_COLUMN_BASIS) +
      (column.width === undefined ? extra : 0),
  }));
  const contentWidth = reserved + resolved.reduce((sum, column) => sum + column.width, 0);

  return {
    columns: resolved,
    contentWidth,
    viewportWidth: containerWidth ?? contentWidth,
  };
}
