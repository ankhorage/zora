import { expect, test } from 'bun:test';

import { resolveCalendarDayLanes } from './resolveCalendarDayLanes';

const week = { dayCount: 7, minimumDayWidth: 96, timeAxisWidth: 56 };

test('keeps minimum day lanes and overflows a narrow scrolling week', () => {
  expect(resolveCalendarDayLanes({ ...week, layout: 'scroll', width: 390 })).toEqual({
    contentWidth: 728,
    dayWidth: 96,
    narrow: false,
  });
});

test('fits all seven days and the time axis into a mobile viewport', () => {
  const lanes = resolveCalendarDayLanes({ ...week, layout: 'fit', width: 390 });

  expect(lanes.contentWidth).toBe(390);
  expect(lanes.dayWidth * 7 + 56).toBeCloseTo(390);
  expect(lanes.narrow).toBe(true);
});

test('presents a wide week identically in both layouts', () => {
  const fit = resolveCalendarDayLanes({ ...week, layout: 'fit', width: 1000 });

  expect(fit).toEqual(resolveCalendarDayLanes({ ...week, layout: 'scroll', width: 1000 }));
  expect(fit.narrow).toBe(false);
});
