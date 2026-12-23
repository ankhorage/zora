import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

import { AUTH_LOADING_DISABLED_PROPS, AUTH_PROVIDER_ITEM_SCHEMA } from './constants/formMeta';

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
      itemSchema: AUTH_PROVIDER_ITEM_SCHEMA,
    },
    ...AUTH_LOADING_DISABLED_PROPS,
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
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
    },
  },
} as const satisfies ZoraComponentMeta;
