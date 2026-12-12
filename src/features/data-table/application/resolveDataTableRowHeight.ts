import type { DataTableDensity } from '../../../types/data-table';
import {
  DATA_TABLE_COMFORTABLE_ROW_HEIGHT,
  DATA_TABLE_COMPACT_ROW_HEIGHT,
  DATA_TABLE_LIST_BASE_HEIGHT,
  DATA_TABLE_LIST_DETAIL_HEIGHT,
  DATA_TABLE_LIST_SELECTION_HEIGHT,
} from '../constants/layout';

/*** Resolves the estimated GridView row height, used until the row is measured, for the table or compact-list presentation. */
export function resolveDataTableRowHeight({
  density,
  detailColumnCount,
  hasSelection,
  presentation,
}: {
  density: DataTableDensity;
  detailColumnCount: number;
  hasSelection: boolean;
  presentation: 'table' | 'list';
}): number {
  if (presentation === 'table') {
    return density === 'compact'
      ? DATA_TABLE_COMPACT_ROW_HEIGHT
      : DATA_TABLE_COMFORTABLE_ROW_HEIGHT;
  }

  return (
    DATA_TABLE_LIST_BASE_HEIGHT +
    detailColumnCount * DATA_TABLE_LIST_DETAIL_HEIGHT +
    (hasSelection ? DATA_TABLE_LIST_SELECTION_HEIGHT : 0)
  );
}
