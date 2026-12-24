import { BOX_PAINT_PROPS, PAINT_COLOR_VALUE } from '../../constants/authoring';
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
    minWidth: { category: 'Layout', responsive: true, type: 'spacing' },
    maxWidth: { category: 'Layout', responsive: true, type: 'spacing' },
    minHeight: { category: 'Layout', responsive: true, type: 'spacing' },
    maxHeight: { category: 'Layout', responsive: true, type: 'spacing' },
    position: {
      type: 'enum',
      category: 'Layout',
      enum: ['absolute', 'relative', 'static'],
      responsive: true,
    },
    top: { category: 'Layout', responsive: true, type: 'number' },
    right: { category: 'Layout', responsive: true, type: 'number' },
    bottom: { category: 'Layout', responsive: true, type: 'number' },
    left: { category: 'Layout', responsive: true, type: 'number' },
    orientation: { type: 'enum', category: 'Layout', enum: ['horizontal', 'vertical'] },
    color: { category: 'Style', ...PAINT_COLOR_VALUE },
    borderColor: BOX_PAINT_PROPS.borderColor,
    borderWidth: BOX_PAINT_PROPS.borderWidth,
    thickness: { category: 'Layout', type: 'number' },
  },
} as const satisfies ZoraComponentMeta;
