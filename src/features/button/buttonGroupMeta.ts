import type { ZoraComponentMeta } from '../../types/authoring';

export const buttonGroupMeta = {
  name: 'ButtonGroup',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['Button', 'CallToActionButton', 'PaletteIconButton', 'IconButton'],
  blueprint: {
    label: 'Button group',
    defaultProps: {
      align: 'end',
      gap: 's',
      orientation: 'horizontal',
    },
  },
  props: {
    align: {
      type: 'enum',
      category: 'Layout',
      label: 'Align',
      enum: ['start', 'center', 'end', 'stretch', 'between'],
      default: 'end',
    },
    orientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Orientation',
      enum: ['horizontal', 'vertical', 'responsive'],
      default: 'horizontal',
    },
    gap: {
      type: 'enum',
      category: 'Layout',
      label: 'Gap',
      enum: ['xs', 's', 'm', 'l'],
      default: 's',
    },
    reverse: {
      category: 'Layout',
      default: false,
      label: 'Reverse order',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
