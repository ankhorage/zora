import { ROLE_COLOR_PROP } from '../../constants/authoring';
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
    color: ROLE_COLOR_PROP,
    size: {
      type: 'enum',
      category: 'Style',
      enum: ['s', 'm', 'l'],
    },
  },
} as const satisfies ZoraComponentMeta;
