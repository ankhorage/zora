import type { ZoraComponentMeta } from '../../types/authoring';
import { RELATIVE_WIDTH_PROPS } from '../layout/constants';

export const imageMeta = {
  name: 'Image',
  category: 'component',
  description: 'Displays an image from the app media registry or a resolved runtime source.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Image' },
  props: {
    fit: {
      type: 'enum',
      category: 'Layout',
      enum: ['cover', 'contain', 'stretch', 'repeat', 'center', 'none'],
    },
    aspectRatio: { category: 'Layout', type: 'number' },
    width: RELATIVE_WIDTH_PROPS.width,
    maxWidth: RELATIVE_WIDTH_PROPS.maxWidth,
    height: { category: 'Layout', type: 'number' },
    radius: { category: 'Style', type: 'radius' },
    fallbackSource: { type: 'media', category: 'Content', mediaKinds: ['image'] },
    source: {
      type: 'media',
      category: 'Content',
      label: 'Source',
      mediaKinds: ['image'],
      authoring: { authority: 'instance' },
    },
    alt: {
      type: 'string',
      category: 'Accessibility',
      label: 'Alt text',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
