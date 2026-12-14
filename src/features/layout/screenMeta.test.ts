import { expect, test } from 'bun:test';

import { SAFE_AREA_EDGES } from './constants';
import { screenMeta } from './screenMeta';

test('Screen authoring metadata defaults to every serializable safe-area edge', () => {
  expect(screenMeta.props.safeArea).toEqual({
    type: 'array',
    category: 'Layout',
    label: 'Safe area edges',
    enum: SAFE_AREA_EDGES,
    default: SAFE_AREA_EDGES,
  });
});
