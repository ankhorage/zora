import { expect, test } from 'bun:test';

import { createCalendarTimeGridIntervals } from './createCalendarTimeGridIntervals';

test('preserves a timed event duration without inflating its TimeGrid extent', () => {
  const intervals = createCalendarTimeGridIntervals({
    dates: [new Date(2026, 11, 24)],
    events: [
      {
        id: 'publication',
        range: {
          allDay: false,
          end: '2026-12-24T09:01:00Z',
          start: '2026-12-24T09:00:00Z',
          timeZone: 'Europe/Zurich',
        },
        title: 'Publication',
      },
    ],
    intersectsDate: () => true,
    timeGridHeaderHeight: 36,
    timeZone: 'Europe/Zurich',
    visibleTimeRange: { endMinute: 24 * 60, startMinute: 0 },
  });

  expect(intervals).toEqual([
    {
      extent: 1,
      id: '2026-12-24:publication',
      laneId: '2026-12-24',
      start: 636,
    },
  ]);
});
