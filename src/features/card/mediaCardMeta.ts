import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const mediaCardMeta = {
  name: 'MediaCard',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  events: {
    press: {
      label: 'Press',
      eventType: 'mediaCard.press',
      payloadFields: [],
    },
  },
  props: {
    title: {
      category: 'Content',
      type: 'string',
    },
    description: {
      category: 'Content',
      type: 'string',
    },
    eyebrow: {
      category: 'Content',
      type: 'string',
    },
    imageSource: {
      type: 'media',
      category: 'Content',
      mediaKinds: ['image'],
    },
    imageLabel: {
      category: 'Accessibility',
      type: 'string',
    },
    imageAspectRatio: {
      category: 'Layout',
      type: 'number',
    },
    tone: {
      type: 'enum',
      category: 'Style',
      enum: ['default', 'subtle', 'outline'],
    },
    compact: {
      category: 'Layout',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
