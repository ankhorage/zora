import type { ZoraComponentMeta } from '../../types/authoring';

export const fontGlyphMeta = {
  name: 'FontGlyph',
  category: 'component',
  description: 'Renders one explicitly selected observed glyph from its verified font asset.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Font glyph' },
  props: {
    font: {
      type: 'media',
      category: 'Content',
      label: 'Verified font asset',
      mediaKinds: ['font'],
      authoring: { authority: 'instance' },
    },
    glyph: {
      type: 'string',
      category: 'Content',
      label: 'Observed glyph',
      authoring: { authority: 'instance' },
    },
    observation: {
      type: 'object',
      category: 'Typography',
      label: 'Selected observed typography',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
