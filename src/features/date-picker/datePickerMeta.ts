import type { ZoraComponentMeta } from '../../types/authoring';

export const datePickerMeta = {
  name: 'DatePicker',
  category: 'component',
  description: 'Captures a local calendar date through the shared BottomSheet picker host.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Date picker',
    defaultProps: {
      disabled: false,
      placeholder: 'Choose date',
      required: false,
      value: null,
    },
  },
  events: {
    valueChange: {
      label: 'Value change',
      eventType: 'datePicker.valueChange',
      description: 'Emitted when a local calendar date is selected.',
      payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
    },
  },
  props: {
    value: {
      type: 'string',
      category: 'State',
      label: 'Value',
      default: null,
      authoring: { authority: 'instance' },
    },
    label: { category: 'Content', label: 'Label', type: 'string' },
    description: { category: 'Content', label: 'Description', type: 'string' },
    error: { category: 'Validation', label: 'Error', type: 'string' },
    placeholder: {
      category: 'Content',
      default: 'Choose date',
      label: 'Placeholder',
      type: 'string',
    },
    minDate: { category: 'Validation', label: 'Minimum date', type: 'string' },
    maxDate: { category: 'Validation', label: 'Maximum date', type: 'string' },
    disabled: {
      category: 'State',
      default: false,
      label: 'Disabled',
      type: 'boolean',
    },
    required: {
      category: 'Validation',
      default: false,
      label: 'Required',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
