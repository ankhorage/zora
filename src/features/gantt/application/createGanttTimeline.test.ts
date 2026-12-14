import { expect, test } from 'bun:test';

import { createGanttTimeline } from './createGanttTimeline';

test('maps end and duration ranges to the shared day-scale time world', () => {
  const timeline = createGanttTimeline({
    currentDate: '2026-12-02T00:00:00.000Z',
    rows: [
      {
        task: {
          id: 'end',
          range: { end: '2026-12-03T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
          title: 'End range',
        },
      },
      {
        task: {
          id: 'duration',
          range: { duration: 'P2D', start: '2026-12-03T00:00:00.000Z' },
          title: 'Duration range',
        },
      },
    ],
  });

  expect(timeline.intervals).toEqual([
    { extent: 2, id: 'end', laneId: 'end', start: 0 },
    { extent: 2, id: 'duration', laneId: 'duration', start: 2 },
  ]);
  expect(timeline.currentDateOffset).toBe(1);
  expect(timeline.nonWorkingOffsets).toContain(5);
});

test('keeps a sub-scale task duration exact while presentation supplies its own minimum bar size', () => {
  const timeline = createGanttTimeline({
    rows: [
      {
        task: {
          id: 'short',
          range: { end: '2026-12-01T02:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
          title: 'Short task',
        },
      },
    ],
    scale: 'day',
  });

  expect(timeline.intervals[0]?.extent).toBeCloseTo(2 / 24);
});
