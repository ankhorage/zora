import type { ZoraComponentMeta } from '../../types/authoring';

export const accordionMeta = {
  name: 'Accordion',
  category: 'component',
  description: 'Groups expandable content items with single or multiple expansion behavior.',
  directManifestNode: true,
  allowedChildren: ['AccordionItem'],
  blueprint: {
    label: 'Accordion',
    defaultProps: { collapsible: true, type: 'single' },
  },
  props: {
    type: {
      type: 'enum',
      category: 'Behavior',
      label: 'Expansion mode',
      enum: ['single', 'multiple'],
      default: 'single',
    },
    collapsible: {
      category: 'Behavior',
      default: true,
      label: 'Collapsible',
      type: 'boolean',
    },
    disabled: {
      category: 'State',
      default: false,
      label: 'Disabled',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
