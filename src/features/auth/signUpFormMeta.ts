import type { ZoraComponentMeta } from '../../types/authoring';

export const signUpFormMeta = {
  name: 'SignUpForm',
  category: 'pattern',
  description: 'Collects configurable account fields for sign-up.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Sign-up form',
    defaultProps: {
      disabled: false,
      loading: false,
      signInLabel: 'Sign in',
      submitLabel: 'Sign up',
    },
  },
  events: {
    submit: {
      label: 'Submit',
      eventType: 'signUpForm.submit',
      payloadFields: [{ label: 'Values', path: 'values', type: 'record' }],
    },
    signIn: {
      label: 'Sign in',
      eventType: 'signUpForm.signIn',
      payloadFields: [],
    },
  },
  props: {
    fields: {
      type: 'array',
      category: 'Authentication',
      label: 'Fields',
      itemSchema: [
        { key: 'name', schema: { category: 'Identity', label: 'Name', type: 'string' } },
        { key: 'label', schema: { category: 'Content', label: 'Label', type: 'string' } },
        {
          key: 'type',
          schema: {
            type: 'enum',
            category: 'Authentication',
            label: 'Type',
            enum: ['email', 'number', 'otp', 'password', 'tel', 'text', 'url'],
          },
        },
        {
          key: 'placeholder',
          schema: { category: 'Content', label: 'Placeholder', type: 'string' },
        },
        {
          key: 'required',
          schema: { category: 'Validation', label: 'Required', type: 'boolean' },
        },
        {
          key: 'disabled',
          schema: { category: 'State', label: 'Disabled', type: 'boolean' },
        },
      ],
    },
    signInLabel: { category: 'Content', label: 'Sign-in label', type: 'string' },
    submitLabel: { category: 'Content', label: 'Submit label', type: 'string' },
    error: { category: 'State', label: 'Error', type: 'string' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
