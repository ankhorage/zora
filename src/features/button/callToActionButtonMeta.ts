import type { ZoraComponentMeta } from '../../types/authoring';

import { buttonMeta } from './buttonMeta';

// CallToActionButton reuses Button's theme recipe at render time; its own props stay instance-authored.
const { authoring: _c, ...color } = buttonMeta.props.color;
const { authoring: _v, ...variant } = buttonMeta.props.variant;
const { authoring: _s, ...size } = buttonMeta.props.size;

export const callToActionButtonMeta = {
  ...buttonMeta,
  name: 'CallToActionButton',
  blueprint: { label: 'CallToActionButton', defaultProps: { children: 'Get started' } },
  events: buttonMeta.events,
  props: {
    ...buttonMeta.props,
    color,
    variant,
    size,
    children: { ...buttonMeta.props.children, default: 'Get started' },
  },
} as const satisfies ZoraComponentMeta;
