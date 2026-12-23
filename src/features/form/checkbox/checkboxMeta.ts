import type { ZoraComponentMeta } from '../../../types/authoring';
import { ZORA_COLORS } from '../../theme/colorModel';

export const checkboxMeta = {
  name: 'Checkbox',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Checkbox', defaultProps: { checked: false, label: 'Option' } },
  events: {
    checkedChange: {
      label: 'Checked change',
      eventType: 'checkbox.checkedChange',
      description: 'Emitted when the checked state changes.',
      payloadFields: [{ label: 'Checked', path: 'checked', type: 'boolean' }],
    },
  },
  props: {
    label: { category: 'Content', label: 'Label', type: 'string' },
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

export const checkboxGroupMeta = {
  name: 'CheckboxGroup',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Checkbox group',
    defaultProps: { value: [], options: [{ label: 'First option', value: 'option-a' }] },
  },
  props: {
    value: { category: 'State', label: 'Value', type: 'array' },
    options: { category: 'Content', label: 'Options', type: 'array' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
    },
  },
} as const satisfies ZoraComponentMeta;
