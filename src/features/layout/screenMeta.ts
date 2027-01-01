import { SCREEN_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { SAFE_AREA_EDGES } from './constants';

export const screenMeta = {
  name: 'Screen',
  category: 'layout',
  directManifestNode: true,
  allowedChildren: [...SCREEN_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Screen',
  },
  props: {
    width: {
      type: 'enum',
      category: 'Layout',
      label: 'Width',
      enum: ['full', 'inset', 'narrow', 'default', 'wide'],
      default: 'full',
    },
    scroll: {
      category: 'Layout',
      default: true,
      label: 'Scroll',
      type: 'boolean',
    },
    safeArea: {
      type: 'array',
      category: 'Layout',
      label: 'Safe area edges',
      enum: SAFE_AREA_EDGES,
      default: SAFE_AREA_EDGES,
    },
  },
} as const satisfies ZoraComponentMeta;
