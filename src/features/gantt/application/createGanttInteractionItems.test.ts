import { expect, test } from 'bun:test';

import { createGanttInteractionItems } from './createGanttInteractionItems';

test('uses TimeGrid lane placements rather than row indexes for interaction world coordinates', () => {
  const items = createGanttInteractionItems({
    editable: true,
    intervals: [{ extent: 2, id: 'task', laneId: 'task', start: 3 }],
    lanes: [
      { height: 24, id: 'summary' },
      { height: 48, id: 'task' },
    ],
    taskById: new Map([
      [
        'task',
        {
          id: 'task',
          range: { end: '2026-12-02T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
          title: 'Task',
        },
      ],
    ]),
  });

  expect(items).toMatchObject([
    { height: 48, id: 'task', laneIndex: 1, readOnly: false, width: 2, x: 3, y: 24 },
  ]);
});
