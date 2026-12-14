import {
  CHESS_ALLOWED_CHILDREN,
  CONTAINER_ALLOWED_CHILDREN,
  GAME_ALLOWED_CHILDREN,
  TABLETOP_ALLOWED_CHILDREN,
} from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { LAYOUT_PROPS } from './constants';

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
    cols: { category: 'Layout', default: 1, type: 'number' },
    gap: { category: 'Spacing', type: 'spacing' },
    rowGap: { category: 'Spacing', type: 'spacing' },
    colGap: { category: 'Spacing', type: 'spacing' },
    minItemWidth: { category: 'Layout', type: 'number' },
  },
} as const satisfies ZoraComponentMeta;
