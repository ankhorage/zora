import { describe, expect, test } from 'bun:test';

import { createCalendarMonthGridItems } from './createCalendarMonthGridItems';

/*** Builds 42 month cells with the requested event counts by cell index. */
function createCells(eventCounts: ReadonlyMap<number, number> = new Map()) {
  return Array.from({ length: 42 }, (_, index) => ({
    eventCount: eventCounts.get(index) ?? 0,
    id: String(index),
  }));
}

describe('createCalendarMonthGridItems', () => {
  test('spreads seven equal columns across wide and narrow widths', () => {
    for (const width of [1120, 350]) {
      const items = createCalendarMonthGridItems({
        cellHeight: 42,
        cellWidth: width / 7,
        cells: createCells(),
        eventHeight: 24,
      });

      expect(items.slice(0, 7).map((item) => item.x)).toEqual(
        [0, 1, 2, 3, 4, 5, 6].map((column) => (column * width) / 7),
      );
      expect(items.every((item) => item.width === width / 7 && item.height === 42)).toBeTrue();
    }
  });

  test('grows a week to its busiest day and moves the following weeks down', () => {
    const items = createCalendarMonthGridItems({
      cellHeight: 42,
      cellWidth: 50,
      cells: createCells(
        new Map([
          [8, 3],
          [9, 1],
        ]),
      ),
      eventHeight: 24,
    });

    expect(items[0]).toMatchObject({ height: 42, y: 0 });
    expect(items[7]).toMatchObject({ height: 114, y: 42 });
    expect(items[13]).toMatchObject({ height: 114, y: 42 });
    expect(items[14]).toMatchObject({ height: 42, y: 156 });
  });
});
