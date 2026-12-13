import type { ZoraComponentMeta } from '../../types/authoring';

export const signInFormMeta = {
  name: 'SignInForm',
  category: 'pattern',
  description: 'Collects an account identifier and secret for sign-in.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Sign-in form',
    defaultProps: {
      identifiers: ['email'],
      identifierLabel: 'Email',
      secretLabel: 'Password',
      forgotPasswordLabel: 'Forgot password',
      signUpLabel: 'Sign up',
      submitLabel: 'Sign in',
      loading: false,
      disabled: false,
    },
  },
  events: {
    submit: {
      label: 'Submit',
      eventType: 'signInForm.submit',
      payloadFields: [
        { label: 'Identifier', path: 'identifier', type: 'string' },
        { label: 'Identifier kind', path: 'identifierKind', type: 'string' },
        { label: 'Secret', path: 'secret', type: 'string' },
      ],
    },
    forgotPassword: {
      label: 'Forgot password',
      eventType: 'signInForm.forgotPassword',
      payloadFields: [],
    },
    signUp: {
      label: 'Sign up',
      eventType: 'signInForm.signUp',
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
    secretLabel: { category: 'Content', label: 'Secret label', type: 'string' },
    forgotPasswordLabel: {
      category: 'Content',
      label: 'Forgot-password label',
      type: 'string',
    },
    signUpLabel: { category: 'Content', label: 'Sign-up label', type: 'string' },
    submitLabel: { category: 'Content', label: 'Submit label', type: 'string' },
    error: { category: 'State', label: 'Error', type: 'string' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
