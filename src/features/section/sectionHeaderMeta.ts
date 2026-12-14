import type { ZoraComponentMeta } from '../../types/authoring';

export const sectionHeaderMeta = {
  name: 'SectionHeader',
  category: 'pattern',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Section header',
    defaultProps: {
      description: 'Short description.',
      title: 'Section title',
    },
  },
  props: {
    title: {
      category: 'Content',
      default: 'Section title',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Short description.',
      label: 'Description',
      type: 'string',
    },
    eyebrow: {
      category: 'Content',
      label: 'Eyebrow',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
