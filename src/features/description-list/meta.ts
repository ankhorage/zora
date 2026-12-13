import type { ZoraComponentMeta } from '../../types/authoring';

export const descriptionListMeta = {
  name: 'DescriptionList',
  category: 'pattern',
  description: 'Displays aligned label/value entries with optional icons and dividers.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Description list', defaultProps: { items: [] } },
  props: {
    items: {
      type: 'array',
      category: 'Content',
      label: 'Entries',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', label: 'Entry ID', type: 'string' } },
        { key: 'label', schema: { category: 'Content', label: 'Label', type: 'string' } },
        { key: 'value', schema: { category: 'Content', label: 'Value', type: 'string' } },
        {
          key: 'icon',
          schema: { category: 'Content', label: 'Icon', type: 'object' },
        },
      ],
      authoring: { authority: 'instance' },
    },
    layout: {
      type: 'enum',
      category: 'Layout',
      label: 'Layout',
      enum: ['responsive', 'stacked', 'inline'],
      default: 'responsive',
      authoring: { authority: 'instance' },
    },
    dividers: {
      type: 'boolean',
      category: 'Layout',
      label: 'Dividers',
      default: true,
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
