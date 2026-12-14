import type {
  ZoraComponentPropArrayItemSchema,
  ZoraComponentPropSchema,
} from '../../../types/authoring';

export const AUTH_FIELD_ITEM_SCHEMA = [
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
  { key: 'placeholder', schema: { category: 'Content', label: 'Placeholder', type: 'string' } },
  { key: 'required', schema: { category: 'Validation', label: 'Required', type: 'boolean' } },
  { key: 'disabled', schema: { category: 'State', label: 'Disabled', type: 'boolean' } },
] as const satisfies readonly ZoraComponentPropArrayItemSchema[];

export const AUTH_FORM_STATE_PROPS = {
  disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  error: { category: 'State', label: 'Error', type: 'string' },
  loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
} as const satisfies Readonly<Record<string, ZoraComponentPropSchema>>;

export const AUTH_LOADING_DISABLED_PROPS = {
  disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
} as const satisfies Readonly<Record<string, ZoraComponentPropSchema>>;

export const AUTH_PROVIDER_ITEM_SCHEMA = [
  { key: 'id', schema: { category: 'Identity', label: 'Provider ID', type: 'string' } },
  { key: 'label', schema: { category: 'Content', label: 'Label', type: 'string' } },
  { key: 'disabled', schema: { category: 'State', label: 'Disabled', type: 'boolean' } },
  { key: 'loading', schema: { category: 'State', label: 'Loading', type: 'boolean' } },
] as const satisfies readonly ZoraComponentPropArrayItemSchema[];
