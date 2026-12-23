import { ROLE_COLOR_PROP } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const metricCardMeta = {
  name: 'MetricCard',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  events: {
    press: {
      label: 'Press',
      eventType: 'metricCard.press',
      payloadFields: [],
    },
  },
  props: {
    label: {
      category: 'Content',
      type: 'string',
    },
    value: {
      category: 'Content',
      type: 'string',
    },
    description: {
      category: 'Content',
      type: 'string',
    },
    delta: {
      category: 'Content',
      type: 'string',
    },
    deltaColor: { ...ROLE_COLOR_PROP, label: 'Delta color' },
    tone: {
      type: 'enum',
      category: 'Style',
      enum: ['default', 'subtle', 'outline'],
    },
    compact: {
      category: 'Layout',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
