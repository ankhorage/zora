import { COMPONENT_THEME_AUTHORING } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { TYPOGRAPHY_STYLE_PROPS } from './constants/styleProps';

export const textMeta = {
  name: 'Text',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Text', defaultProps: { text: 'Text' } },
  i18n: { fields: [{ defaultTextProp: 'text', keyProp: 'i18nKey' }] },
  props: {
    text: {
      type: 'string',
      category: 'Content',
      label: 'Text',
      default: 'Text',
      authoring: { authority: 'instance' },
    },
    i18nKey: {
      type: 'string',
      category: 'Content',
      label: 'i18n key',
      authoring: { authority: 'instance' },
    },
    variant: {
      type: 'enum',
      category: 'Typography',
      label: 'Variant',
      enum: ['body', 'lead', 'bodySmall', 'caption', 'label', 'eyebrow', 'code'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    ...TYPOGRAPHY_STYLE_PROPS,
  },
} as const satisfies ZoraComponentMeta;
