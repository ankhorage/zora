import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { PAINT_PROPS } from '../layout/constants';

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
    ...PAINT_PROPS,
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    feedback: {
      type: 'enum',
      category: 'Interaction',
      label: 'Feedback',
      enum: ['auto', 'opacity', 'highlight', 'ripple', 'none'],
      default: 'auto',
    },
    accessibilityLabel: {
      category: 'Accessibility',
      label: 'Accessible label',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
