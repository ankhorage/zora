import type { ZoraComponentMeta } from '../../../types/authoring';
import { ZORA_COLORS } from '../../theme/colorModel';

export const switchMeta = {
  name: 'Switch',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Switch', defaultProps: { checked: false, children: 'Option' } },
  events: {
    checkedChange: {
      label: 'Checked change',
      eventType: 'switch.checkedChange',
      description: 'Emitted when the checked state changes.',
      payloadFields: [{ label: 'Checked', path: 'checked', type: 'boolean' }],
    },
  },
  props: {
    children: { category: 'Content', label: 'Label', type: 'string' },
    checked: { category: 'State', default: false, label: 'Checked', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
    },
  },
} as const satisfies ZoraComponentMeta;
