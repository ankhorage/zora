import type { ZoraComponentMeta } from '../../types/authoring';

export const forgotPasswordFormMeta = {
  name: 'ForgotPasswordForm',
  category: 'pattern',
  description: 'Collects an account identifier to start password recovery.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Forgot password form',
    defaultProps: {
      identifiers: ['email'],
      identifierLabel: 'Email',
      signInLabel: 'Sign in',
      submitLabel: 'Send code',
      loading: false,
      disabled: false,
    },
  },
  events: {
    submit: {
      label: 'Submit',
      eventType: 'forgotPasswordForm.submit',
      payloadFields: [
        { label: 'Identifier', path: 'identifier', type: 'string' },
        { label: 'Identifier kind', path: 'identifierKind', type: 'string' },
      ],
    },
    signIn: {
      label: 'Sign in',
      eventType: 'forgotPasswordForm.signIn',
      payloadFields: [],
    },
  },
  props: {
    identifiers: {
      type: 'array',
      category: 'Authentication',
      label: 'Identifiers',
      default: ['email'],
    },
    identifierLabel: { category: 'Content', label: 'Identifier label', type: 'string' },
    signInLabel: { category: 'Content', label: 'Sign-in label', type: 'string' },
    submitLabel: { category: 'Content', label: 'Submit label', type: 'string' },
    error: { category: 'State', label: 'Error', type: 'string' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
