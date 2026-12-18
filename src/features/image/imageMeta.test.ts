import { expect, test } from 'bun:test';

import { imageMeta } from './imageMeta';

test('Image width uses the portable spacing size type while height stays numeric', () => {
  expect(imageMeta.props.width).toEqual({
    category: 'Layout',
    type: 'spacing',
  });
  expect(imageMeta.props.height.type).toBe('number');
});
