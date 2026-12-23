import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

export const oauthProviderButtonMeta = {
  name: 'OAuthProviderButton',
  category: 'pattern',
  description: 'Renders a provider-branded OAuth action button.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'OAuth provider button',
    defaultProps: {
      color: 'neutral',
      disabled: false,
      fullWidth: true,
      loading: false,
      providerId: 'google',
      size: 'l',
      variant: 'outline',
    },
  },
  events: {
    press: {
      label: 'Press',
      eventType: 'oauthProviderButton.press',
      payloadFields: [{ label: 'Provider ID', path: 'providerId', type: 'string' }],
    },
  },
  props: {
    providerId: {
      category: 'Authentication',
      default: 'google',
      label: 'Provider ID',
      type: 'string',
    },
    label: { category: 'Content', label: 'Label', type: 'string' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    fullWidth: { category: 'Layout', default: true, label: 'Full width', type: 'boolean' },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
      default: 'l',
    },
    variant: {
      type: 'enum',
      category: 'Style',
      label: 'Variant',
      enum: ['solid', 'outline', 'ghost', 'soft'],
      default: 'outline',
    },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      default: 'neutral',
    },
  },
} as const satisfies ZoraComponentMeta;
