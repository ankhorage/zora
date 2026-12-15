import { expect, test } from 'bun:test';

import { createPlannerPresentation } from './createPlannerPresentation';

const items = [
  {
    assigneeId: 'ada',
    id: 'scheduled',
    priority: 'high',
    schedule: { allDay: true, end: '2026-12-03', start: '2026-12-02' },
    status: 'open',
    title: 'Scheduled',
  },
  { id: 'backlog', priority: 'low', status: 'todo', title: 'Backlog' },
  { assigneeId: 'ada', id: 'done', status: 'done', title: 'Done' },
] as const;

test('filters and groups scheduled and unscheduled Planner items without changing caller order', () => {
  expect(createPlannerPresentation({ items })).toEqual([
    { id: 'Scheduled', items: [items[0]], label: 'Scheduled' },
    { id: 'Backlog', items: [items[1], items[2]], label: 'Backlog' },
  ]);
  expect(
    createPlannerPresentation({ filter: { assigneeIds: ['ada'] }, groupBy: 'status', items }),
  ).toEqual([
    { id: 'open', items: [items[0]], label: 'open' },
    { id: 'done', items: [items[2]], label: 'done' },
  ]);
});
