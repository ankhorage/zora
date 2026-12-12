import type { ZoraComponentMeta } from '../../types/authoring';
import { AUTH_FORM_SUBMIT_PROPS } from './authFormSubmitProps';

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
        { path: 'identifier', type: 'string', label: 'Identifier' },
        { path: 'identifierKind', type: 'string', label: 'Identifier kind' },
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
    identifierLabel: { type: 'string', category: 'Content', label: 'Identifier label' },
    ...AUTH_FORM_SUBMIT_PROPS,
  },
} as const satisfies ZoraComponentMeta;
