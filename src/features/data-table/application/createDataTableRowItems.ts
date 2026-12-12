import type { GridRectItem } from '@ankhorage/grid-view';

/*** Stacks stable row identities into GridView world rectangles, using a row's measured height once known. */
export function createDataTableRowItems(
  rowIds: readonly string[],
  estimatedRowHeight: number,
  measuredHeights: ReadonlyMap<string, number>,
  contentWidth: number,
): readonly GridRectItem[] {
  let y = 0;
  return rowIds.map((id) => {
    const height = measuredHeights.get(id) ?? estimatedRowHeight;
    const item = { height, id, width: contentWidth, x: 0, y };
    y += height;
    return item;
  });
}

/*** Returns the total world height spanned by vertically stacked row items. */
export function resolveDataTableContentHeight(items: readonly GridRectItem[]): number {
  const last = items.at(-1);
  return last ? last.y + last.height : 0;
}

/*** Fits the GridView viewport to the height the host grants, never exceeding the rows' own height. */
export function resolveDataTableViewportHeight(
  contentHeight: number,
  hostHeight: number | undefined,
): number {
  return hostHeight === undefined ? contentHeight : Math.min(contentHeight, hostHeight);
}
