import type { GridRectItem } from '@ankhorage/grid-view';

const DAYS_PER_WEEK = 7;

/*** Lays out month cells in seven equal columns, growing each week to fit its busiest day. */
export function createCalendarMonthGridItems(input: {
  readonly cellHeight: number;
  readonly cells: readonly Readonly<{ eventCount: number; id: string }>[];
  readonly cellWidth: number;
  readonly eventHeight: number;
}): readonly GridRectItem[] {
  const { cellHeight, cellWidth, cells, eventHeight } = input;
  const weekHeights = Array.from({ length: Math.ceil(cells.length / DAYS_PER_WEEK) }, (_, week) => {
    const days = cells.slice(week * DAYS_PER_WEEK, (week + 1) * DAYS_PER_WEEK);
    return cellHeight + Math.max(...days.map((day) => day.eventCount)) * eventHeight;
  });
  return cells.map((cell, index) => {
    const week = Math.floor(index / DAYS_PER_WEEK);
    return {
      height: weekHeights.at(week) ?? cellHeight,
      id: cell.id,
      width: cellWidth,
      x: (index % DAYS_PER_WEEK) * cellWidth,
      y: weekHeights.slice(0, week).reduce((total, height) => total + height, 0),
    };
  });
}
