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

test('maps UTC events into the displayed local date and wall-clock extent across DST', () => {
  const presentation = createSchedulerPresentation({
    displayedDate: '2026-03-29',
    events: [
      timed('dst', '2026-03-29T00:30:00Z', '2026-03-29T02:30:00Z', 'Europe/Zurich'),
      timed('boundary', '2026-03-29T22:30:00Z', '2026-03-29T23:30:00Z', 'Europe/Zurich'),
    ],
    timeZone: 'Europe/Zurich',
    view: 'days',
    days: 2,
  });

  expect(
    presentation.intervals.map(({ extent, event, start }) => ({ extent, id: event.id, start })),
  ).toEqual([
    { extent: 180, id: 'dst', start: 90 },
    { extent: 60, id: 'boundary', start: 30 },
  ]);
});

test('marks event-specific readonly state on the GridInteractions item contract', () => {
  const presentation = createSchedulerPresentation({
    displayedDate: '2026-12-14',
    events: [
      { ...timed('locked', '2026-12-14T09:00:00Z', '2026-12-14T10:00:00Z'), editable: false },
    ],
    timeZone: 'UTC',
  });

  expect(presentation.interactionItems).toEqual([expect.objectContaining({ readOnly: true })]);
});

function timed(id: string, start: `${string}Z`, end: `${string}Z`, timeZone = 'UTC') {
  return {
    id,
    range: { allDay: false as const, end, start, timeZone },
    resourceIds: ['room-a'],
    title: id,
  };
}
