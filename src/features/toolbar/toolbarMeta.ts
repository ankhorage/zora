import type { ZoraComponentMeta } from '../../types/authoring';

export const toolbarMeta = {
  name: 'Toolbar',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [
    'ActionGroup',
    'Button',
    'IconButton',
    'SearchInput',
    'Select',
    'Chip',
    'ChipGroup',
    'Text',
    'Divider',
  ],
  description:
    'Visible horizontal or vertical group of contextual actions and controls; layout owns placement.',
  blueprint: { label: 'Toolbar', defaultProps: { compact: true, floating: false } },
  props: {
    floating: { type: 'boolean', category: 'Style', label: 'Floating', default: false },
    compact: { type: 'boolean', category: 'Layout', label: 'Compact', default: true },
    orientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Orientation',
      enum: ['horizontal', 'vertical'],
      default: 'horizontal',
    },
    dividers: { type: 'boolean', category: 'Layout', label: 'Dividers', default: false },
  },
} as const satisfies ZoraComponentMeta;
