import { ROLE_COLOR_PROP } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const badgeMeta = {
  name: 'Badge',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  props: {
    children: {
      category: 'Content',
      type: 'string',
    },
    color: ROLE_COLOR_PROP,
    variant: {
      type: 'enum',
      category: 'Style',
      enum: ['solid', 'soft', 'outline'],
    },
    size: {
      type: 'enum',
      category: 'Style',
      enum: ['s', 'm', 'l'],
    },
  },
} as const satisfies ZoraComponentMeta;
