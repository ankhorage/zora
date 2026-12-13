import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const pressableMeta = {
  name: 'Pressable',
  category: 'foundation',
  description: 'Wraps manifest content in the canonical Surface press interaction.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: { label: 'Pressable' },
  events: {
    press: {
      label: 'Press',
      eventType: 'pressable.press',
      description: 'Emitted when the press action runs.',
      payloadFields: [],
    },
    longPress: {
      label: 'Long press',
      eventType: 'pressable.longPress',
      description: 'Emitted when the long press action runs.',
      payloadFields: [],
    },
  },
  props: {
    disabled: { type: 'boolean', category: 'State', label: 'Disabled', default: false },
    feedback: {
      type: 'enum',
      category: 'Interaction',
      label: 'Feedback',
      enum: ['auto', 'opacity', 'highlight', 'ripple', 'none'],
      default: 'auto',
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessible label',
    },
  },
} as const satisfies ZoraComponentMeta;
