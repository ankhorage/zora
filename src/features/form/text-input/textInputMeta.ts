import type { ZoraComponentMeta } from '../../../types/authoring';

export const textInputMeta = {
  name: 'TextInput',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Text input',
    defaultProps: {
      placeholder: 'Enter text…',
      value: '',
    },
  },
  events: {
    changeText: {
      label: 'Change text',
      eventType: 'textInput.changeText',
      description: 'Emitted when the input value changes.',
      payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
    },
    clear: {
      label: 'Clear',
      eventType: 'textInput.clear',
      description: 'Emitted after the clear action emptied the input.',
      payloadFields: [],
    },
  },
  props: {
    placeholder: {
      category: 'Content',
      label: 'Placeholder',
      type: 'string',
    },
    value: {
      category: 'Content',
      default: '',
      label: 'Value',
      type: 'string',
    },
    clearable: {
      category: 'Behavior',
      default: false,
      label: 'Clearable',
      type: 'boolean',
    },
    clearLabel: {
      category: 'Content',
      default: 'Clear input',
      label: 'Clear label',
      type: 'string',
    },
    leadingIcon: { category: 'Content', label: 'Leading icon', type: 'object' },
    trailingIcon: { category: 'Content', label: 'Trailing icon', type: 'object' },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
    },
    disabled: {
      category: 'State',
      default: false,
      label: 'Disabled',
      type: 'boolean',
    },
    readOnly: {
      category: 'State',
      default: false,
      label: 'Read-only',
      type: 'boolean',
    },
    multiline: {
      category: 'Layout',
      default: false,
      label: 'Multiline',
      type: 'boolean',
    },
    secureTextEntry: {
      category: 'State',
      default: false,
      label: 'Secure text entry',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
