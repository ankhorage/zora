import { expect, test } from 'bun:test';

import { flowViewportToGrid, gridViewportToFlow } from './mapFlowViewport';

test('round-trips the public flow viewport through the canonical grid viewport', () => {
  const flow = { pan: { x: 32, y: -24 }, zoom: 2 };
  const grid = flowViewportToGrid(flow, { height: 300, width: 400 });

  expect(grid).toMatchObject({ offsetX: -16, offsetY: 12, pixelsPerUnitX: 2, pixelsPerUnitY: 2 });
  expect(gridViewportToFlow(grid)).toEqual(flow);
});
