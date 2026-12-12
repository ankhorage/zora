import { expect, test } from 'bun:test';

import {
  createDataTableRowItems,
  resolveDataTableContentHeight,
  resolveDataTableViewportHeight,
} from './createDataTableRowItems';
import { resolveDataTableLayout } from './resolveDataTableLayout';
import { resolveDataTableRowHeight } from './resolveDataTableRowHeight';

const columns = [
  { header: 'Logo', id: 'logo', width: 48 },
  { header: 'Company', id: 'company' },
  { header: 'Website', id: 'website', minWidth: 200 },
];

test('distributes spare container width across flexible columns only', () => {
  const layout = resolveDataTableLayout({
    columns,
    containerWidth: 1000,
    hasActions: true,
    hasSelection: true,
  });

  expect(layout.viewportWidth).toBe(1000);
  expect(layout.contentWidth).toBe(1000);
  expect(layout.columns[0]?.width).toBe(48);
  expect(layout.columns[1]?.width).toBe(408);
  expect(layout.columns[2]?.width).toBe(448);
});

test('keeps content wider than the viewport so GridView scrolls horizontally', () => {
  const layout = resolveDataTableLayout({
    columns,
    containerWidth: 300,
    hasActions: false,
    hasSelection: false,
  });

  expect(layout.viewportWidth).toBe(300);
  expect(layout.contentWidth).toBe(48 + 160 + 200);
});

test('stacks row items by stable id using measured heights over estimates', () => {
  const estimate = resolveDataTableRowHeight({
    density: 'compact',
    detailColumnCount: 0,
    hasSelection: false,
    presentation: 'table',
  });
  const items = createDataTableRowItems(['a', 'b', 'c'], estimate, new Map([['b', 120]]), 400);

  expect(items.map((item) => [item.id, item.y, item.height, item.width])).toEqual([
    ['a', 0, estimate, 400],
    ['b', estimate, 120, 400],
    ['c', estimate + 120, estimate, 400],
  ]);
  expect(resolveDataTableContentHeight(items)).toBe(estimate * 2 + 120);
  expect(resolveDataTableContentHeight([])).toBe(0);
  expect(
    resolveDataTableRowHeight({
      density: 'comfortable',
      detailColumnCount: 2,
      hasSelection: true,
      presentation: 'list',
    }),
  ).toBeGreaterThan(estimate);
});

test('fits the viewport to the host height without an arbitrary cap', () => {
  expect(resolveDataTableViewportHeight(560_000, 900)).toBe(900);
  expect(resolveDataTableViewportHeight(300, 900)).toBe(300);
  expect(resolveDataTableViewportHeight(300, undefined)).toBe(300);
});
