import { expect, test } from 'bun:test';

import { resolveLineChartGeometry } from './resolveLineChartGeometry';

test('normalizes finite numeric and ISO-time observations while excluding invalid values', () => {
  const geometry = resolveLineChartGeometry([
    { x: '2026-01-01T00:00:00.000Z', y: 3 },
    { x: 2, y: 4 },
    { x: 'not-a-time', y: 5 },
    { x: 6, y: Number.NaN },
  ]);

  expect(geometry.points).toEqual([
    { x: Date.parse('2026-01-01T00:00:00.000Z'), y: 3 },
    { x: 2, y: 4 },
  ]);
  expect(geometry.y).toEqual({ min: 3, max: 4 });
});

test('creates finite non-zero ranges for empty and flat series', () => {
  expect(resolveLineChartGeometry([])).toMatchObject({
    x: { max: 1, min: 0 },
    y: { max: 1, min: 0 },
  });
  expect(resolveLineChartGeometry([{ x: 10, y: 0 }])).toMatchObject({
    x: { max: 11, min: 9 },
    y: { max: 1, min: -1 },
  });
});
