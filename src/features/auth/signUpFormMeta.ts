import type { ZoraComponentMeta } from '../../types/authoring';

import { AUTH_FIELD_ITEM_SCHEMA, AUTH_FORM_STATE_PROPS } from './constants/formMeta';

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
      itemSchema: AUTH_FIELD_ITEM_SCHEMA,
    },
    signInLabel: { category: 'Content', label: 'Sign-in label', type: 'string' },
    submitLabel: { category: 'Content', label: 'Submit label', type: 'string' },
    ...AUTH_FORM_STATE_PROPS,
  },
} as const satisfies ZoraComponentMeta;
