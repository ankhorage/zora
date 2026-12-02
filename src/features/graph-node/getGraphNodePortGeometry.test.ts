import { expect, test } from 'bun:test';

import { getGraphNodePortGeometry } from './getGraphNodePortGeometry';

test('provides shared virtualized dimensions and anchors for GraphNode ports', () => {
  expect(
    getGraphNodePortGeometry({
      ports: [
        { direction: 'input', id: 'input', label: 'Input' },
        { direction: 'output', id: 'output', label: 'Output' },
      ],
    }),
  ).toEqual({
    height: 120,
    ports: [
      { anchor: { x: 26, y: 54 }, id: 'input' },
      { anchor: { x: 198, y: 98 }, id: 'output' },
    ],
    width: 224,
  });
});

test('uses the measured port section offset without changing horizontal anchors', () => {
  expect(
    getGraphNodePortGeometry({
      ports: [{ direction: 'output', id: 'output', label: 'Output' }],
      portsTop: 71,
      width: 300,
    }),
  ).toEqual({
    height: 115,
    ports: [{ anchor: { x: 274, y: 93 }, id: 'output' }],
    width: 300,
  });
});
