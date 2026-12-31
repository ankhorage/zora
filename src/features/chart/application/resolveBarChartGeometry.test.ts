import { expect, test } from 'bun:test';

import { resolveBarChartGeometry } from './resolveBarChartGeometry';

test('gives each finite value one category slot and keeps the zero baseline in range', () => {
  const geometry = resolveBarChartGeometry([
    { label: 'Jan', value: 3 },
    { label: 'Feb', value: Number.NaN },
    { label: 'Mar', value: -2 },
  ]);

  expect(geometry.bars.map((bar) => bar.label)).toEqual(['Jan', 'Mar']);
  expect(geometry.x).toEqual({ min: 0, max: 2 });
  expect(geometry.y).toEqual({ min: -2, max: 3 });
});

test('creates renderable ranges for empty and all-zero series', () => {
  expect(resolveBarChartGeometry([])).toMatchObject({
    x: { max: 1, min: 0 },
    y: { max: 1, min: 0 },
  });
  expect(resolveBarChartGeometry([{ label: 'Jan', value: 0 }]).y).toEqual({ min: 0, max: 1 });
});
