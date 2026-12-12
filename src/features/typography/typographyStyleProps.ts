import { COMPONENT_THEME_AUTHORING } from '../../constants/authoring';
import { ZORA_COLORS, ZORA_EMPHASES } from '../theme/colorModel';

/** Style, layout, and weight prop declarations shared by the Text and Heading authoring metadata. */
export const TYPOGRAPHY_STYLE_PROPS = {
  color: {
    type: 'enum',
    category: 'Style',
    label: 'Color',
    enum: ZORA_COLORS,
    authoring: COMPONENT_THEME_AUTHORING,
  },
  emphasis: {
    type: 'enum',
    category: 'Style',
    label: 'Emphasis',
    enum: ZORA_EMPHASES,
    authoring: COMPONENT_THEME_AUTHORING,
  },
  align: {
    type: 'enum',
    category: 'Layout',
    label: 'Align',
    enum: ['auto', 'left', 'right', 'center', 'justify'],
    authoring: COMPONENT_THEME_AUTHORING,
  },
  weight: {
    type: 'enum',
    category: 'Typography',
    label: 'Weight',
    enum: ['regular', 'medium', 'semiBold', 'bold'],
    authoring: COMPONENT_THEME_AUTHORING,
  },
  italic: {
    type: 'boolean',
    category: 'Typography',
    label: 'Italic',
    authoring: COMPONENT_THEME_AUTHORING,
  },
  numberOfLines: {
    type: 'number',
    category: 'Layout',
    label: 'Line clamp',
    authoring: { authority: 'instance' },
  },
} as const;
