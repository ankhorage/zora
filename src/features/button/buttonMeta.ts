import { BOX_COLOR_PROPS, COMPONENT_THEME_AUTHORING } from '../../constants/authoring';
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
    disabled: { category: 'State', type: 'boolean' },
    loading: { category: 'State', type: 'boolean' },
    children: {
      type: 'string',
      category: 'Content',
      label: 'Label',
      default: 'Continue',
      authoring: { authority: 'instance' },
    },
    accessibilityLabel: {
      category: 'Accessibility',
      label: 'Accessible label',
      type: 'string',
    },
    leadingIcon: { category: 'Content', label: 'Leading icon', type: 'object' },
    trailingIcon: { category: 'Content', label: 'Trailing icon', type: 'object' },
    orientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Orientation',
      enum: ['horizontal', 'vertical'],
      default: 'horizontal',
    },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    ...BOX_COLOR_PROPS,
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
