import type { ZoraComponentMeta } from '../../types/authoring';

export const descriptionListMeta = {
  name: 'DescriptionList',
  category: 'pattern',
  description: 'Aligned label and value entries with optional icons and dividers.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Description list', defaultProps: { items: [] } },
  props: {
    items: {
      type: 'array',
      category: 'Content',
      label: 'Entries',
      itemSchema: [
        { key: 'id', schema: { type: 'string', category: 'Identity', label: 'Entry ID' } },
        { key: 'label', schema: { type: 'string', category: 'Content', label: 'Label' } },
        { key: 'value', schema: { type: 'string', category: 'Content', label: 'Value' } },
        {
          key: 'icon',
          schema: {
            type: 'media',
            category: 'Content',
            label: 'SVG or image icon',
            mediaKinds: ['image'],
          },
        },
      ],
      authoring: { authority: 'instance' },
    },
    layout: {
      type: 'enum',
      category: 'Layout',
      label: 'Layout',
      enum: ['responsive', 'horizontal', 'vertical'],
      default: 'responsive',
      authoring: { authority: 'instance' },
    },
    dividers: {
      type: 'boolean',
      category: 'Appearance',
      label: 'Dividers',
      default: true,
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
