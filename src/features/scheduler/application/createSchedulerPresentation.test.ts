import { expect, test } from 'bun:test';

import { createSchedulerPresentation } from './createSchedulerPresentation';

test('places overlapping resource events into independent TimeGrid lanes and exposes busy overlays', () => {
  const presentation = createSchedulerPresentation({
    displayedDate: '2026-12-14',
    events: [
      timed('first', '2026-12-14T09:00:00Z', '2026-12-14T10:00:00Z'),
      timed('second', '2026-12-14T09:30:00Z', '2026-12-14T10:30:00Z'),
    ],
    resources: [
      {
        availability: [
          {
            availability: 'busy',
            range: {
              allDay: false,
              end: '2026-12-14T12:00:00Z',
              start: '2026-12-14T11:00:00Z',
              timeZone: 'UTC',
            },
          },
        ],
        id: 'room-a',
        label: 'Room A',
      },
    ],
    timeZone: 'UTC',
    view: 'resourceDay',
  });

  expect(presentation.lanes).toHaveLength(2);
  expect(presentation.intervals.map((interval) => interval.columns)).toEqual([2, 2]);
  expect(presentation.availability).toEqual([
    expect.objectContaining({ availability: 'busy', end: 720, start: 660 }),
  ]);
});

test('clips N-day events to visible hours and keeps all-day events outside timed intervals', () => {
  const presentation = createSchedulerPresentation({
    allDayEvents: [
      {
        id: 'holiday',
        range: { allDay: true, end: '2026-12-15', start: '2026-12-14' },
        title: 'Holiday',
      },
    ],
    days: 2,
    displayedDate: '2026-12-14',
    events: [timed('early', '2026-12-14T07:30:00Z', '2026-12-14T09:30:00Z')],
    timeZone: 'UTC',
    view: 'days',
    visibleEndMinute: 600,
    visibleStartMinute: 480,
  });

  expect(presentation.dates).toEqual(['2026-12-14', '2026-12-15']);
  expect(presentation.intervals).toEqual([expect.objectContaining({ extent: 90, start: 480 })]);
  expect(presentation.allDayEvents.map((event) => event.id)).toEqual(['holiday']);
});

function timed(id: string, start: `${string}Z`, end: `${string}Z`) {
  return {
    id,
    range: { allDay: false as const, end, start, timeZone: 'UTC' },
    resourceIds: ['room-a'],
    title: id,
  };
}
