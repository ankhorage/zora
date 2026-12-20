import { expect, test } from 'bun:test';

import { resolveCalendarVisibleTimeRange } from './resolveCalendarVisibleTimeRange';

test('resolves a configured day and week visible time range', () => {
  expect(resolveCalendarVisibleTimeRange({ end: '18:00', start: '08:00' })).toEqual({
    endMinute: 18 * 60,
    startMinute: 8 * 60,
  });
});

test('retains the full-day default for absent or invalid visible time ranges', () => {
  expect(resolveCalendarVisibleTimeRange(undefined)).toEqual({ endMinute: 1440, startMinute: 0 });
  expect(resolveCalendarVisibleTimeRange({ end: '08:00', start: '18:00' })).toEqual({
    endMinute: 1440,
    startMinute: 0,
  });
});
