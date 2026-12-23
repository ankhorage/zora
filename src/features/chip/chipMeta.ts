import type { ZoraComponentMeta } from '../../types/authoring';

export const chipMeta = {
  name: 'Chip',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  events: {
    press: {
      label: 'Press',
      eventType: 'chip.press',
      payloadFields: [],
    },
  },
  props: {
    children: {
      category: 'Content',
      type: 'string',
    },
    selected: {
      category: 'State',
      type: 'boolean',
    },
    disabled: {
      category: 'State',
      type: 'boolean',
    },
    color: {
      type: 'color',
      category: 'Style',
      enum: ['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'],
    },
    size: {
      type: 'enum',
      category: 'Style',
      enum: ['s', 'm', 'l'],
    },
  },
} as const satisfies ZoraComponentMeta;
