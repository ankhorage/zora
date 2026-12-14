import type { ZoraComponentMeta } from '../../types/authoring';

import { LAYOUT_PROPS } from './constants';

export const dividerMeta = {
  name: 'Divider',
  category: 'foundation',
  directManifestNode: true,
  allowedChildren: [],
  props: {
    ...Object.fromEntries(
      Object.entries(LAYOUT_PROPS).filter(([key]) => key !== 'width' && key !== 'height'),
    ),
    orientation: { type: 'enum', category: 'Layout', enum: ['horizontal', 'vertical'] },
    color: { category: 'Style', type: 'color' },
    thickness: { category: 'Layout', type: 'number' },
  },
} as const satisfies ZoraComponentMeta;
