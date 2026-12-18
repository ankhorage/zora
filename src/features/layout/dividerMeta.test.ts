import { expect, test } from 'bun:test';

import { dividerMeta } from './dividerMeta';

test('declares responsive relative bounds and placement that Surface Divider already forwards', () => {
  expect(dividerMeta.props.minWidth).toEqual({
    category: 'Layout',
    responsive: true,
    type: 'spacing',
  });
  expect(dividerMeta.props.maxWidth).toEqual(dividerMeta.props.minWidth);
  expect(dividerMeta.props.minHeight).toEqual(dividerMeta.props.minWidth);
  expect(dividerMeta.props.maxHeight).toEqual(dividerMeta.props.minWidth);
  expect(dividerMeta.props.position).toEqual({
    category: 'Layout',
    enum: ['absolute', 'relative', 'static'],
    responsive: true,
    type: 'enum',
  });

  const offset = { category: 'Layout', responsive: true, type: 'number' };
  expect(dividerMeta.props.top).toEqual(offset);
  expect(dividerMeta.props.right).toEqual(offset);
  expect(dividerMeta.props.bottom).toEqual(offset);
  expect(dividerMeta.props.left).toEqual(offset);
});
