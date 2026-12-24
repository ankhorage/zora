import type { ZoraComponentMeta } from '../../types/authoring';

import { buttonMeta } from './buttonMeta';

// PaletteIconButton reuses Button's theme recipe at render time; its own props stay instance-authored.
const { authoring: _c, ...color } = buttonMeta.props.color;
const { authoring: _v, ...variant } = buttonMeta.props.variant;
const { authoring: _s, ...size } = buttonMeta.props.size;

export const paletteIconButtonMeta = {
  name: 'PaletteIconButton',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Palette icon', defaultProps: { children: 'Palette', iconName: 'apps' } },
  events: buttonMeta.events,
  props: {
    iconName: { category: 'Content', default: 'apps', label: 'Icon name', type: 'string' },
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
    bg: buttonMeta.props.bg,
    borderColor: buttonMeta.props.borderColor,
    borderWidth: buttonMeta.props.borderWidth,
    variant: { ...variant, default: 'soft' },
    size,
  },
} as const satisfies ZoraComponentMeta;
