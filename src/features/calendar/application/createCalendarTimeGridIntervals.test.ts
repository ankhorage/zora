import { expect, test } from 'bun:test';

import { createCalendarTimeGridIntervals } from './createCalendarTimeGridIntervals';

test('keeps a short timed event readable without changing its duration or start coordinate', () => {
  const range = {
    allDay: false as const,
    end: '2026-12-24T09:01:00Z',
    start: '2026-12-24T09:00:00Z',
    timeZone: 'Europe/Zurich',
  };
  const events = [
    {
      id: 'publication',
      range,
      title: 'Publication',
    },
  ];
  const intervals = createCalendarTimeGridIntervals({
    dates: [new Date(2026, 11, 24)],
    events,
    intersectsDate: () => true,
    minimumEventExtent: 48,
    timeGridHeaderHeight: 36,
    timeZone: 'Europe/Zurich',
    visibleTimeRange: { endMinute: 24 * 60, startMinute: 0 },
  });

  expect(intervals).toEqual([
    {
      extent: 48,
      id: '2026-12-24:publication',
      laneId: '2026-12-24',
      start: 636,
    },
  ]);
  expect(events[0]?.range).toEqual(range);
});
