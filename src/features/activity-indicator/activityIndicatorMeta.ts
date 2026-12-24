import { PAINT_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const activityIndicatorMeta = {
  name: 'ActivityIndicator',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Activity indicator', defaultProps: { size: 'small' } },
  props: {
    size: { type: 'enum', category: 'Style', label: 'Size', enum: ['small', 'large'] },
    color: { category: 'Style', label: 'Color', ...PAINT_COLOR_VALUE },
    animating: { category: 'State', default: true, label: 'Animating', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
