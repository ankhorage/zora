import type { DataTableColumnAlign } from '../../../types/data-table';
import type { TextAlign } from '../../typography/public';

/*** Maps a column alignment to the text alignment of its header and plain cells. */
export function resolveDataTableTextAlign(align: DataTableColumnAlign | undefined): TextAlign {
  switch (align) {
    case 'center':
      return 'center';
    case 'end':
      return 'right';
    case 'start':
    default:
      return 'left';
  }
}
