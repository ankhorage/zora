import { expect, test } from 'bun:test';

import { SAFE_AREA_EDGES } from './constants';
import { screenMeta } from './screenMeta';

test('Screen authoring exposes full, inset, and bounded widths with full as default', () => {
  expect(screenMeta.props.width).toEqual({
    type: 'enum',
    category: 'Layout',
    label: 'Width',
    enum: ['full', 'inset', 'narrow', 'default', 'wide'],
    default: 'full',
  });
});

test('Screen authoring metadata defaults to every serializable safe-area edge', () => {
  expect(screenMeta.props.safeArea).toEqual({
    type: 'array',
    category: 'Layout',
    label: 'Safe area edges',
    enum: SAFE_AREA_EDGES,
    default: SAFE_AREA_EDGES,
  });
});
