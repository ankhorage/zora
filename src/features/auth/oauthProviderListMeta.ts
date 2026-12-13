import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

export const oauthProviderListMeta = {
  name: 'OAuthProviderList',
  category: 'pattern',
  description: 'Renders a configurable group of OAuth provider actions.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'OAuth provider list',
    defaultProps: {
      providers: [{ id: 'google', label: 'Continue with Google' }],
      layout: 'stack',
      loading: false,
      disabled: false,
    },
  },
  events: {
    providerPress: {
      label: 'Provider press',
      eventType: 'oauthProviderList.providerPress',
      payloadFields: [{ label: 'Provider ID', path: 'providerId', type: 'string' }],
    },
  },
  props: {
    providers: {
      type: 'array',
      category: 'Authentication',
      label: 'Providers',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', label: 'Provider ID', type: 'string' } },
        { key: 'label', schema: { category: 'Content', label: 'Label', type: 'string' } },
        { key: 'disabled', schema: { category: 'State', label: 'Disabled', type: 'boolean' } },
        { key: 'loading', schema: { category: 'State', label: 'Loading', type: 'boolean' } },
      ],
    },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    fullWidth: { category: 'Layout', label: 'Full width', type: 'boolean' },
    layout: {
      type: 'enum',
      category: 'Layout',
      label: 'Layout',
      enum: ['stack', 'inline'],
      default: 'stack',
    },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
    },
    variant: {
      type: 'enum',
      category: 'Style',
      label: 'Variant',
      enum: ['solid', 'outline', 'ghost', 'soft'],
    },
    color: {
      type: 'enum',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
    },
  },
} as const satisfies ZoraComponentMeta;
