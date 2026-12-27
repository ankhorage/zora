import { COMPONENT_THEME_AUTHORING } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { TYPOGRAPHY_STYLE_PROPS } from './constants/styleProps';

export const headingMeta = {
  name: 'Heading',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['Text', 'Link'],
  blueprint: { label: 'Heading', defaultProps: { level: 2, text: 'Heading' } },
  i18n: { fields: [{ defaultTextProp: 'text', keyProp: 'i18nKey' }] },
  props: {
    text: {
      type: 'string',
      category: 'Content',
      label: 'Text',
      default: 'Heading',
      authoring: { authority: 'instance' },
    },
    i18nKey: {
      type: 'string',
      category: 'Content',
      label: 'i18n key',
      authoring: { authority: 'instance' },
    },
    level: {
      type: 'enum',
      category: 'Semantics',
      label: 'Level',
      enum: [1, 2, 3, 4, 5, 6],
      default: 2,
      authoring: { authority: 'instance' },
    },
    size: {
      type: 'enum',
      category: 'Typography',
      label: 'Size',
      enum: ['display', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    ...TYPOGRAPHY_STYLE_PROPS,
  },
} as const satisfies ZoraComponentMeta;
