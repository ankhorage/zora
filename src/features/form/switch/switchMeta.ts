import { BOX_PAINT_PROPS, ROLE_COLOR_PROP } from '../../../constants/authoring';
import type { ZoraComponentMeta } from '../../../types/authoring';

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
    color: ROLE_COLOR_PROP,
    ...BOX_PAINT_PROPS,
  },
} as const satisfies ZoraComponentMeta;
