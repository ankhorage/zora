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
