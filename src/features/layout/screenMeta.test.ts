import { expect, test } from 'bun:test';

import { screenMeta } from './screenMeta';

test('Screen authoring metadata enables the serializable safe-area contract by default', () => {
  expect(screenMeta.props.safeArea).toEqual({
    type: 'array',
    category: 'Layout',
    label: 'Safe area edges',
    enum: ['top', 'right', 'bottom', 'left'],
    default: true,
  });
});
