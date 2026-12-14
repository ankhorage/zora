import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const keyboardAvoidingViewMeta = {
  name: 'KeyboardAvoidingView',
  category: 'layout',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Keyboard avoiding view',
    defaultProps: {
      behavior: 'padding',
      enabled: true,
      keyboardVerticalOffset: 0,
    },
  },
  props: {
    behavior: {
      type: 'enum',
      category: 'Behavior',
      label: 'Behavior',
      enum: ['height', 'position', 'padding'],
      default: 'padding',
    },
    enabled: {
      category: 'Behavior',
      default: true,
      label: 'Enabled',
      type: 'boolean',
    },
    keyboardVerticalOffset: {
      category: 'Layout',
      default: 0,
      label: 'Keyboard vertical offset',
      type: 'number',
    },
  },
} as const satisfies ZoraComponentMeta;
