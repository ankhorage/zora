import { expect, test } from 'bun:test';

import { createPlannerScheduleProposal } from './createPlannerScheduleProposal';

test('maps a Scheduler date, time, and resource destination into Planner scheduling ownership', () => {
  expect(
    createPlannerScheduleProposal({
      destination: {
        range: {
          allDay: false,
          end: '2026-12-14T10:30:00.000Z',
          start: '2026-12-14T09:00:00.000Z',
          timeZone: 'UTC',
        },
        resourceId: 'room-b',
      },
      workItemId: 'backlog-item',
    }),
  ).toEqual({
    resourceIds: ['room-b'],
    schedule: {
      allDay: false,
      end: '2026-12-14T10:30:00.000Z',
      start: '2026-12-14T09:00:00.000Z',
      timeZone: 'UTC',
    },
    workItemId: 'backlog-item',
  });
});
