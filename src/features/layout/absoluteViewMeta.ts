import type { ZoraComponentMeta } from '../../types/authoring';

/*** Describe a parent-relative absolute layer with Surface-owned placement and interaction semantics. */
export const absoluteViewMeta = {
  name: 'AbsoluteView',
  category: 'layout',
  description: 'Parent-relative absolute layer for independently composed presentation content.',
  directManifestNode: true,
  allowedChildren: [
    'Badge',
    'Button',
    'CallToActionButton',
    'PaletteIconButton',
    'ButtonGroup',
    'Card',
    'GameEntity',
    'Heading',
    'Icon',
    'Image',
    'ProgressBar',
    'ProgressRing',
    'Text',
    'View',
  ],
  blueprint: {
    label: 'Absolute view',
    defaultProps: { blocking: false, padding: 0, placement: 'fill' },
  },
  props: {
    placement: {
      type: 'enum',
      category: 'Layout',
      label: 'Placement',
      enum: [
        'fill',
        'center',
        'top',
        'bottom',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
      ],
      default: 'fill',
      authoring: { authority: 'instance' },
    },
    blocking: {
      type: 'boolean',
      category: 'Interaction',
      label: 'Block pointer input',
      default: false,
      authoring: { authority: 'instance' },
    },
    padding: {
      type: 'number',
      category: 'Layout',
      label: 'Padding',
      default: 0,
      authoring: { authority: 'instance' },
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
