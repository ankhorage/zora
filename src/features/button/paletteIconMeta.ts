import type { ZoraComponentMeta } from '../../types/authoring';
import { buttonMeta } from './buttonMeta';

// PaletteIcon reuses Button's theme recipe at render time; its own props stay instance-authored.
const { authoring: _c, ...color } = buttonMeta.props.color;
const { authoring: _v, ...variant } = buttonMeta.props.variant;
const { authoring: _s, ...size } = buttonMeta.props.size;

export const paletteIconMeta = {
  name: 'PaletteIcon',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Palette icon', defaultProps: { iconName: 'apps', children: 'Palette' } },
  events: buttonMeta.events,
  props: {
    iconName: { type: 'string', category: 'Content', label: 'Icon name', default: 'apps' },
    children: {
      type: 'string',
      category: 'Content',
      label: 'Label',
      authoring: { authority: 'instance' },
    },
    accessibilityLabel: buttonMeta.props.accessibilityLabel,
    disabled: buttonMeta.props.disabled,
    loading: buttonMeta.props.loading,
    color,
    variant: { ...variant, default: 'soft' },
    size,
  },
} as const satisfies ZoraComponentMeta;
