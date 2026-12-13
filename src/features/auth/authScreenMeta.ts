import type { ZoraComponentMeta } from '../../types/authoring';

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
    error: { category: 'State', label: 'Error', type: 'string' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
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
    oauthProviders: {
      type: 'array',
      category: 'Authentication',
      label: 'OAuth providers',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', label: 'Provider ID', type: 'string' } },
        { key: 'label', schema: { category: 'Content', label: 'Label', type: 'string' } },
        { key: 'disabled', schema: { category: 'State', label: 'Disabled', type: 'boolean' } },
        { key: 'loading', schema: { category: 'State', label: 'Loading', type: 'boolean' } },
      ],
    },
    oauthSeparatorLabel: {
      category: 'Content',
      default: 'or continue with password',
      label: 'OAuth separator label',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
