import { ROLE_COLOR_PROP } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const iconButtonMeta = {
  name: 'IconButton',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  events: {
    press: {
      label: 'Press',
      eventType: 'iconButton.press',
      payloadFields: [],
    },
  },
  props: {
    iconName: {
      category: 'Content',
      type: 'string',
    },
    label: {
      category: 'Accessibility',
      type: 'string',
    },
    disabled: {
      category: 'State',
      type: 'boolean',
    },
    loading: {
      category: 'State',
      type: 'boolean',
    },
    color: ROLE_COLOR_PROP,
    size: {
      type: 'enum',
      category: 'Style',
      enum: ['s', 'm', 'l'],
    },
    variant: {
      type: 'enum',
      category: 'Style',
      enum: ['solid', 'outline', 'ghost', 'soft'],
    },
  },
} as const satisfies ZoraComponentMeta;
