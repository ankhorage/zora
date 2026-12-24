import { ROLE_COLOR_PROP } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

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
    color: ROLE_COLOR_PROP,
  },
} as const satisfies ZoraComponentMeta;
