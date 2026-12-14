import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const gradientMeta = {
  name: 'Gradient',
  category: 'component',
  description: 'Renders a host-backed gradient container for nested manifest content.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Gradient',
  },
  props: {
    colors: {
      category: 'Style',
      label: 'Colors',
      type: 'array',
    },
    locations: { category: 'Style', label: 'Locations', type: 'array' },
    width: { category: 'Layout', label: 'Width', type: 'number' },
    height: { category: 'Layout', label: 'Height', type: 'number' },
    minHeight: { category: 'Layout', label: 'Minimum height', type: 'number' },
    radius: { category: 'Style', label: 'Corner radius', type: 'radius' },
    p: { category: 'Layout', label: 'Padding', type: 'spacing' },
  },
} as const satisfies ZoraComponentMeta;
