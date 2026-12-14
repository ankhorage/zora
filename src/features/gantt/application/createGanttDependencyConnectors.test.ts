import { expect, test } from 'bun:test';

import { createGanttDependencyConnectors } from './createGanttDependencyConnectors';

test('routes source ends to target starts with a forward elbow connector', () => {
  const connectors = createGanttDependencyConnectors({
    intervals: [
      { extent: 2, id: 'source', start: 0 },
      { extent: 2, id: 'target', start: 4 },
    ],
    layer: { origin: { x: 0, y: 0 }, pixelsPerUnitX: 10, pixelsPerUnitY: 1 },
    placements: [
      { height: 48, id: 'source', y: 0 },
      { height: 48, id: 'target', y: 48 },
    ],
    taskById: new Map([
      [
        'target',
        {
          dependencyIds: ['source'],
          id: 'target',
          range: { end: '2026-12-02T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
          title: 'Target',
        },
      ],
    ]),
  });

  expect(connectors).toEqual([
    {
      arrowDirection: 'right',
      id: 'source-target',
      segments: [
        { fromX: 20, fromY: 24, toX: 32, toY: 24 },
        { fromX: 32, fromY: 24, toX: 32, toY: 72 },
        { fromX: 32, fromY: 72, toX: 40, toY: 72 },
      ],
    },
  ]);
});

test('routes a backward dependency around the source end before entering the target start', () => {
  const connectors = createGanttDependencyConnectors({
    intervals: [
      { extent: 2, id: 'source', start: 4 },
      { extent: 2, id: 'target', start: 0 },
    ],
    layer: { origin: { x: 0, y: 0 }, pixelsPerUnitX: 10, pixelsPerUnitY: 1 },
    placements: [
      { height: 48, id: 'source', y: 48 },
      { height: 48, id: 'target', y: 0 },
    ],
    taskById: new Map([
      [
        'target',
        {
          dependencyIds: ['source'],
          id: 'target',
          range: { end: '2026-12-02T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
          title: 'Target',
        },
      ],
    ]),
  });

  expect(connectors).toEqual([
    {
      arrowDirection: 'left',
      id: 'source-target',
      segments: [
        { fromX: 60, fromY: 72, toX: 72, toY: 72 },
        { fromX: 72, fromY: 72, toX: 72, toY: 24 },
        { fromX: 72, fromY: 24, toX: 0, toY: 24 },
      ],
    },
  ]);
});
