import type { GridRectItem } from '@ankhorage/grid-view';

/*** Maps stable row identities onto vertically stacked GridView world rectangles. */
export function createDataTableRowItems(
  rowIds: readonly string[],
  rowHeight: number,
  contentWidth: number,
): readonly GridRectItem[] {
  return rowIds.map((id, index) => ({
    height: rowHeight,
    id,
    width: contentWidth,
    x: 0,
    y: index * rowHeight,
  }));
}
