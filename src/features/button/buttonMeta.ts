import { COMPONENT_THEME_AUTHORING } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

export const buttonMeta = {
  name: 'Button',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Button', defaultProps: { children: 'Continue' } },
  events: {
    press: {
      label: 'Press',
      eventType: 'button.press',
      description: 'Emitted when the button action runs.',
      payloadFields: [],
    },
  },
  props: {
    disabled: { type: 'boolean', category: 'State' },
    loading: { type: 'boolean', category: 'State' },
    children: {
      type: 'string',
      category: 'Content',
      label: 'Label',
      default: 'Continue',
      authoring: { authority: 'instance' },
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessible label',
    },
    leadingIcon: { type: 'object', category: 'Content', label: 'Leading icon' },
    trailingIcon: { type: 'object', category: 'Content', label: 'Trailing icon' },
    orientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Orientation',
      enum: ['horizontal', 'vertical'],
      default: 'horizontal',
    },
    color: {
      type: 'enum',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    variant: {
      type: 'enum',
      category: 'Style',
      label: 'Variant',
      enum: ['solid', 'outline', 'ghost', 'soft'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
  },
} as const satisfies ZoraComponentMeta;
