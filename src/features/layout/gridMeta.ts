import {
  BOX_PAINT_PROPS,
  CHESS_ALLOWED_CHILDREN,
  CONTAINER_ALLOWED_CHILDREN,
  GAME_ALLOWED_CHILDREN,
  TABLETOP_ALLOWED_CHILDREN,
} from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { LAYOUT_PROPS, RELATIVE_WIDTH_PROPS } from './constants';

export const gridMeta = {
  name: 'Grid',
  category: 'foundation',
  directManifestNode: true,
  allowedChildren: [
    ...CONTAINER_ALLOWED_CHILDREN,
    ...CHESS_ALLOWED_CHILDREN,
    ...GAME_ALLOWED_CHILDREN,
    ...TABLETOP_ALLOWED_CHILDREN,
  ],
  props: {
    ...LAYOUT_PROPS,
    ...RELATIVE_WIDTH_PROPS,
    ...BOX_PAINT_PROPS,
    cols: { category: 'Layout', default: 1, responsive: true, type: 'number' },
    gap: { category: 'Spacing', responsive: true, type: 'spacing' },
    rowGap: { category: 'Spacing', responsive: true, type: 'spacing' },
    colGap: { category: 'Spacing', responsive: true, type: 'spacing' },
    minItemWidth: { category: 'Layout', responsive: true, type: 'number' },
  },
} as const satisfies ZoraComponentMeta;
