import { expect, test } from 'bun:test';

import { RELATIVE_WIDTH_PROPS } from '../layout/constants';

import { imageMeta } from './imageMeta';

test('Image width uses the portable spacing size type while height stays numeric', () => {
  expect(imageMeta.props.width).toEqual({
    category: 'Layout',
    type: 'spacing',
    responsive: true,
  });
  expect(imageMeta.props.height.type).toBe('number');
});

test('Image declares the canonical relative maxWidth prop', () => {
  expect(imageMeta.props.maxWidth).toEqual(RELATIVE_WIDTH_PROPS.maxWidth);
});
