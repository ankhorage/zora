import type { ZoraComponentMeta } from '../../types/authoring';

import {
  AUTH_FIELD_ITEM_SCHEMA,
  AUTH_FORM_STATE_PROPS,
  AUTH_PROVIDER_ITEM_SCHEMA,
} from './constants/formMeta';

export const authScreenMeta = {
  name: 'AuthScreen',
  category: 'pattern',
  description:
    'Presents a complete responsive sign-in or sign-up screen while leaving authentication orchestration to the consumer.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Auth screen',
    defaultProps: {
      authMode: 'signIn',
      identifiers: ['email'],
      loading: false,
      disabled: false,
    },
  },
  events: {
    modeChange: {
      label: 'Mode change',
      eventType: 'authScreen.modeChange',
      payloadFields: [{ label: 'Mode', path: 'mode', type: 'string' }],
    },
    oauthProviderPress: {
      label: 'OAuth provider press',
      eventType: 'authScreen.oauthProviderPress',
      payloadFields: [{ label: 'Provider ID', path: 'providerId', type: 'string' }],
    },
    signInSubmit: {
      label: 'Sign-in submit',
      eventType: 'authScreen.signInSubmit',
      payloadFields: [
        { label: 'Identifier', path: 'identifier', type: 'string' },
        { label: 'Identifier kind', path: 'identifierKind', type: 'string' },
        { label: 'Secret', path: 'secret', type: 'string' },
      ],
    },
    signUpSubmit: {
      label: 'Sign-up submit',
      eventType: 'authScreen.signUpSubmit',
      payloadFields: [{ label: 'Values', path: 'values', type: 'record' }],
    },
  },
  props: {
    authMode: {
      type: 'enum',
      category: 'Authentication',
      label: 'Auth mode',
      enum: ['signIn', 'signUp'],
      default: 'signIn',
    },
    title: { category: 'Content', label: 'Title', type: 'string' },
    description: { category: 'Content', label: 'Description', type: 'string' },
    info: { category: 'State', label: 'Info', type: 'string' },
    ...AUTH_FORM_STATE_PROPS,
    identifiers: {
      type: 'array',
      category: 'Authentication',
      label: 'Identifiers',
      default: ['email'],
    },
    identifierLabel: { category: 'Content', label: 'Identifier label', type: 'string' },
    signUpFields: {
      type: 'array',
      category: 'Authentication',
      label: 'Sign-up fields',
      itemSchema: AUTH_FIELD_ITEM_SCHEMA,
    },
    oauthProviders: {
      type: 'array',
      category: 'Authentication',
      label: 'OAuth providers',
      itemSchema: AUTH_PROVIDER_ITEM_SCHEMA,
    },
    oauthSeparatorLabel: {
      category: 'Content',
      default: 'or continue with password',
      label: 'OAuth separator label',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
