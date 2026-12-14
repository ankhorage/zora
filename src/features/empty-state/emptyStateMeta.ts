import type { ZoraComponentMeta } from '../../types/authoring';

export const emptyStateMeta = {
  name: 'EmptyState',
  category: 'pattern',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Empty state',
    defaultProps: {
      description: 'Try adding your first item.',
      title: 'Nothing here yet',
    },
  },
  props: {
    title: {
      category: 'Content',
      default: 'Nothing here yet',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Try adding your first item.',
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
