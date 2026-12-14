import { expect, test } from 'bun:test';

import { createGanttRows } from './createGanttRows';

const tasks = [
  {
    id: 'planning',
    range: { end: '2026-12-03T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
    title: 'Planning',
  },
  {
    id: 'build',
    parentId: 'planning',
    range: { end: '2026-12-02T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
    title: 'Build',
  },
  {
    id: 'release',
    range: { end: '2026-12-05T00:00:00.000Z', start: '2026-12-04T00:00:00.000Z' },
    title: 'Release',
  },
] as const;

test('reveals descendants only for expanded Gantt groups while preserving task order', () => {
  expect(createGanttRows(tasks, [])).toEqual([
    { depth: 0, task: tasks[0] },
    { depth: 0, task: tasks[2] },
  ]);
  expect(createGanttRows(tasks, ['planning'])).toEqual([
    { depth: 0, task: tasks[0] },
    { depth: 1, task: tasks[1] },
    { depth: 0, task: tasks[2] },
  ]);
});
