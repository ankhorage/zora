import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

export const timelineMeta = {
  name: 'Timeline',
  category: 'pattern',
  description:
    'Displays an ordered sequence of dated events with accessible icon or image markers.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Timeline', defaultProps: { items: [] } },
  props: {
    items: {
      type: 'array',
      category: 'Content',
      label: 'Events',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', label: 'Event ID', type: 'string' } },
        { key: 'title', schema: { category: 'Content', label: 'Title', type: 'string' } },
        {
          key: 'description',
          schema: { category: 'Content', label: 'Description', type: 'string' },
        },
        { key: 'meta', schema: { category: 'Content', label: 'Date and time', type: 'string' } },
        {
          key: 'status',
          schema: {
            type: 'color',
            category: 'State',
            label: 'Status',
            enum: ZORA_COLORS,
          },
        },
        {
          key: 'icon',
          schema: { category: 'Content', label: 'Icon marker', type: 'object' },
        },
        {
          key: 'marker',
          schema: {
            type: 'media',
            category: 'Content',
            label: 'SVG or image marker',
            mediaKinds: ['image'],
          },
        },
        {
          key: 'markerAlt',
          schema: { category: 'Accessibility', label: 'Marker alternative text', type: 'string' },
        },
      ],
      authoring: { authority: 'instance' },
    },
    compact: {
      type: 'boolean',
      category: 'Layout',
      label: 'Compact',
      default: false,
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
