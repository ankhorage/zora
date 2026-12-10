import type { ZoraComponentMeta } from '../../types/authoring';
import { buttonGroupMeta } from './buttonGroupMeta';

export const actionGroupMeta = {
  name: 'ActionGroup',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['Button', 'IconButton'],
  description: 'Canonical grouping of homogeneous text, icon or icon-plus-text actions.',
  blueprint: {
    label: 'Action group',
    defaultProps: { ...buttonGroupMeta.blueprint.defaultProps, presentation: 'text' },
  },
  props: {
    ...buttonGroupMeta.props,
    presentation: {
      type: 'enum',
      category: 'Style',
      label: 'Presentation',
      enum: ['text', 'icon', 'icon-text'],
      default: 'text',
    },
  },
} as const satisfies ZoraComponentMeta;
