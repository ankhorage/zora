import type { ZoraComponentMeta } from '../../../types/authoring';

export const fieldMeta = {
  name: 'Field',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [
    'Checkbox',
    'CheckboxGroup',
    'RadioGroup',
    'SearchInput',
    'Select',
    'Switch',
    'TextInput',
  ],
  blueprint: { label: 'Field', defaultProps: { label: 'Label' } },
  bindings: {
    props: {
      errorText: {
        label: 'Error text',
        description: 'Field-level validation error.',
        value: { type: 'unknown' },
        acceptsFallback: true,
      },
      disabled: {
        label: 'Disabled',
        description: 'Whether the field is disabled.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    label: { category: 'Content', default: 'Label', label: 'Label', type: 'string' },
    description: { category: 'Content', label: 'Description', type: 'string' },
    helperText: { category: 'Content', label: 'Helper text', type: 'string' },
    errorText: { category: 'Validation', label: 'Error text', type: 'string' },
    required: { category: 'Validation', default: false, label: 'Required', type: 'boolean' },
    invalid: { category: 'Validation', default: false, label: 'Invalid', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    readOnly: { category: 'State', default: false, label: 'Read-only', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
