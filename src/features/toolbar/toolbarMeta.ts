import type { ZoraComponentMeta } from '../../types/authoring';

export const toolbarMeta = {
  name: 'Toolbar',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [
    'ActionGroup',
    'Button',
    'CallToActionButton',
    'PaletteIconButton',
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
    floating: { category: 'Style', default: false, label: 'Floating', type: 'boolean' },
    compact: { category: 'Layout', default: true, label: 'Compact', type: 'boolean' },
    orientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Orientation',
      enum: ['horizontal', 'vertical'],
      default: 'horizontal',
    },
  },
} as const satisfies ZoraComponentMeta;
