import { expect, test } from 'bun:test';

import { gridMeta } from './gridMeta';
import { viewMeta } from './viewMeta';

test('declares the responsive foundational Grid contract that Surface already renders', () => {
  expect(gridMeta.props.cols).toEqual({
    category: 'Layout',
    default: 1,
    responsive: true,
    type: 'number',
  });
  expect(gridMeta.props.gap).toEqual({ category: 'Spacing', responsive: true, type: 'spacing' });
  expect(gridMeta.props.rowGap).toEqual(gridMeta.props.gap);
  expect(gridMeta.props.colGap).toEqual(gridMeta.props.gap);
  expect(gridMeta.props.minItemWidth).toEqual({
    category: 'Layout',
    responsive: true,
    type: 'number',
  });
});

test('publishes the responsive width bounds View publishes', () => {
  const { width, minWidth, maxWidth } = gridMeta.props;
  expect({ width, minWidth, maxWidth }).toEqual({
    width: viewMeta.props.width,
    minWidth: viewMeta.props.minWidth,
    maxWidth: viewMeta.props.maxWidth,
  });
});
