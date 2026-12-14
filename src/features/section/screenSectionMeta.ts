import { SCREEN_SECTION_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const screenSectionMeta = {
  name: 'ScreenSection',
  category: 'layout',
  directManifestNode: true,
  allowedChildren: [...SCREEN_SECTION_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Screen section',
    defaultProps: {
      description: 'Section description.',
      title: 'Section',
    },
  },
  props: {
    title: {
      category: 'Content',
      default: 'Section',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Section description.',
      label: 'Description',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
