import type { ZoraComponentMeta } from '../../../types/authoring';

export const searchInputMeta = {
  name: 'SearchInput',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  description: 'Search-focused text input with clear and submit events.',
  blueprint: {
    label: 'Search input',
    defaultProps: { clearable: true, placeholder: 'Search', size: 'l', value: '' },
  },
  bindings: {
    props: {
      value: {
        label: 'Value',
        description: 'Current search query.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      valueChange: {
        label: 'Value change',
        description: 'Runs whenever the search query changes.',
        payload: {
          eventType: 'searchInput.valueChange',
          fields: [{ label: 'Value', path: 'value', type: 'string' }],
        },
      },
      submit: {
        label: 'Submit',
        description: 'Runs when the user submits the search query.',
        payload: {
          eventType: 'searchInput.submit',
          fields: [{ label: 'Value', path: 'value', type: 'string' }],
        },
      },
      clear: {
        label: 'Clear',
        description: 'Runs when the search query is cleared.',
        payload: { eventType: 'searchInput.clear', fields: [] },
      },
    },
  },
  events: {
    valueChange: {
      label: 'Value change',
      eventType: 'searchInput.valueChange',
      payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
    },
    submit: {
      label: 'Submit',
      eventType: 'searchInput.submit',
      payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
    },
    clear: { label: 'Clear', eventType: 'searchInput.clear', payloadFields: [] },
  },
  props: {
    value: { category: 'Content', default: '', label: 'Value', type: 'string' },
    placeholder: { category: 'Content', default: 'Search', label: 'Placeholder', type: 'string' },
    clearable: { category: 'Behavior', default: true, label: 'Clearable', type: 'boolean' },
    size: { type: 'enum', category: 'Style', label: 'Size', enum: ['s', 'm', 'l'], default: 'l' },
    disabled: { category: 'State', label: 'Disabled', type: 'boolean' },
    readOnly: { category: 'State', label: 'Read only', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
