import type { ZoraComponentMeta } from '../../types/authoring';

export const timePickerMeta = {
  name: 'TimePicker',
  category: 'component',
  description: 'Captures a local HH:mm time through the shared BottomSheet picker host.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Time picker',
    defaultProps: {
      disabled: false,
      placeholder: 'Choose time',
      required: false,
      stepMinutes: 30,
      value: null,
    },
  },
  events: {
    valueChange: {
      label: 'Value change',
      eventType: 'timePicker.valueChange',
      description: 'Emitted when an HH:mm time value is selected.',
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
      default: 'Choose time',
      label: 'Placeholder',
      type: 'string',
    },
    minTime: { category: 'Validation', label: 'Minimum time', type: 'string' },
    maxTime: { category: 'Validation', label: 'Maximum time', type: 'string' },
    stepMinutes: {
      category: 'Behavior',
      default: 30,
      label: 'Step in minutes',
      type: 'number',
    },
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
