import type { ViewStyle } from 'react-native';

import type { DataTableColumn, DataTableColumnAlign } from '../../../types/data-table';
import type { DataTableLayout } from '../application/resolveDataTableLayout';

/*** Resolves the cell width assigned to a column by the shared DataTable layout. */
export function resolveDataTableCellStyle<TRow extends object>(
  column: DataTableColumn<TRow>,
  layout: DataTableLayout,
): ViewStyle {
  return {
    alignItems: resolveCellJustify(column.align),
    width: layout.columns.find((candidate) => candidate.id === column.id)?.width,
  };
}

/*** Maps a column alignment to the cross-axis alignment of its cell content. */
function resolveCellJustify(align: DataTableColumnAlign | undefined): ViewStyle['alignItems'] {
  switch (align) {
    case 'center':
      return 'center';
    case 'end':
      return 'flex-end';
    case 'start':
    default:
      return 'flex-start';
  }
}
