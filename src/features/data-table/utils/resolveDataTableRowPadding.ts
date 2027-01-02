import type { DataTableDensity } from '../../../types/data-table';

/*** Resolves the cell padding shared by the header and rows for one density. */
export function resolveDataTableRowPadding(density: DataTableDensity) {
  return density === 'compact'
    ? { px: 'm' as const, py: 's' as const }
    : { px: 'm' as const, py: 'm' as const };
}
