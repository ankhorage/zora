import type { ZoraComponentMeta } from '../../types/authoring';
export const formMeta = {
  name: 'Form',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['FormError', 'Field'],
  blueprint: {
    label: 'Form',
    defaultProps: { disabled: false, loading: false, submitLabel: 'Submit' },
  },
  bindings: {
    events: {
      submit: {
        label: 'Submit',
        description: 'Runs when the form is submitted.',
        payload: { eventType: 'form.submit', fields: [] },
      },
    },
  },
  events: {
    submit: {
      label: 'Submit',
      eventType: 'form.submit',
      description: 'Emitted when the form is submitted.',
      payloadFields: [],
    },
  },
  slots: {
    actions: {
      label: 'Actions',
      allowedChildren: ['Button', 'CallToActionButton', 'PaletteIconButton', 'ButtonGroup'],
    },
  },
  props: {
    submitLabel: { category: 'Content', default: 'Submit', label: 'Submit label', type: 'string' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
