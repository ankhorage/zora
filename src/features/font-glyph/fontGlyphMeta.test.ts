import { expect, test } from 'bun:test';

import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';

import { fontGlyphMeta } from './fontGlyphMeta';

test('describes a source-linked font glyph with an explicit typography observation', () => {
  expect(fontGlyphMeta.directManifestNode).toBe(true);
  expect(fontGlyphMeta.allowedChildren).toEqual([]);
  expect(fontGlyphMeta.props.font).toMatchObject({ type: 'media', mediaKinds: ['font'] });
  expect(fontGlyphMeta.props.observation).toMatchObject({
    category: 'Typography',
    type: 'object',
  });
  expect(CONTAINER_ALLOWED_CHILDREN).toContain('FontGlyph');
});
