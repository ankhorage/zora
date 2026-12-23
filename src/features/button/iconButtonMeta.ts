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
    variant: {
      type: 'enum',
      category: 'Style',
      enum: ['solid', 'outline', 'ghost', 'soft'],
    },
  },
} as const satisfies ZoraComponentMeta;
