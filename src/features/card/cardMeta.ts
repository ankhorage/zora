import {
  CHESS_ALLOWED_CHILDREN,
  CONTAINER_ALLOWED_CHILDREN,
  GAME_ALLOWED_CHILDREN,
  PAINT_COLOR_VALUE,
  TABLETOP_ALLOWED_CHILDREN,
} from '../../constants/authoring';
import { COMPONENT_THEME_AUTHORING } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { RELATIVE_WIDTH_PROPS, RESPONSIVE_FLEX_GAP_PROPS } from '../layout/constants';

export const cardMeta = {
  name: 'Card',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [
    ...CONTAINER_ALLOWED_CHILDREN,
    ...CHESS_ALLOWED_CHILDREN,
    ...GAME_ALLOWED_CHILDREN,
    ...TABLETOP_ALLOWED_CHILDREN,
  ],
  blueprint: { label: 'Card', defaultProps: { title: 'Card' } },
  events: { press: { label: 'Press', eventType: 'card.press', payloadFields: [] } },
  props: {
    title: {
      type: 'string',
      category: 'Content',
      label: 'Title',
      authoring: { authority: 'instance' },
    },
    description: {
      type: 'string',
      category: 'Content',
      label: 'Description',
      authoring: { authority: 'instance' },
    },
    eyebrow: {
      type: 'string',
      category: 'Content',
      label: 'Eyebrow',
      authoring: { authority: 'instance' },
    },
    width: RELATIVE_WIDTH_PROPS.width,
    minWidth: RELATIVE_WIDTH_PROPS.minWidth,
    maxWidth: RELATIVE_WIDTH_PROPS.maxWidth,
    flex: RESPONSIVE_FLEX_GAP_PROPS.flex,
    bg: {
      ...PAINT_COLOR_VALUE,
      category: 'Style',
      label: 'Background',
      authoring: { authority: 'instance' },
    },
    tone: {
      type: 'enum',
      category: 'Style',
      label: 'Tone',
      enum: ['default', 'subtle', 'outline'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    compact: {
      type: 'boolean',
      category: 'Layout',
      label: 'Compact',
      authoring: COMPONENT_THEME_AUTHORING,
    },
    padding: {
      type: 'spacing',
      category: 'Layout',
      label: 'Padding',
      authoring: COMPONENT_THEME_AUTHORING,
    },
    radius: {
      type: 'radius',
      category: 'Style',
      label: 'Corner radius',
      authoring: COMPONENT_THEME_AUTHORING,
    },
  },
} as const satisfies ZoraComponentMeta;
