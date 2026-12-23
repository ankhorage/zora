import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

import { buttonGroupMeta } from './buttonGroupMeta';

export const actionGroupMeta = {
  name: 'ActionGroup',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['Button', 'CallToActionButton', 'PaletteIconButton', 'IconButton'],
  description: 'Canonical grouping of Button or IconButton actions.',
  blueprint: {
    label: 'Action group',
    defaultProps: buttonGroupMeta.blueprint.defaultProps,
  },
  props: {
    ...buttonGroupMeta.props,
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
    },
  },
} as const satisfies ZoraComponentMeta;
