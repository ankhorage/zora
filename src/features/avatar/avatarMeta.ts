import type { ZoraComponentMeta } from '../../types/authoring';

export const avatarMeta = {
  name: 'Avatar',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  props: {
    source: {
      type: 'media',
      category: 'Content',
      mediaKinds: ['image'],
    },
    name: {
      category: 'Content',
      type: 'string',
    },
    initials: {
      category: 'Content',
      type: 'string',
    },
    label: {
      category: 'Accessibility',
      type: 'string',
    },
    size: {
      type: 'enum',
      category: 'Style',
      enum: ['xs', 's', 'm', 'l', 'xl'],
    },
    shape: {
      type: 'enum',
      category: 'Style',
      enum: ['circle', 'rounded'],
    },
    color: {
      type: 'color',
      category: 'Style',
      enum: ['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'],
    },
  },
} as const satisfies ZoraComponentMeta;
