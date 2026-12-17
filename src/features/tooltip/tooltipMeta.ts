import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const tooltipMeta = {
  name: 'Tooltip',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description: 'Anchored descriptive text shown for its child content.',
  blueprint: { label: 'Tooltip', defaultProps: { content: 'Tooltip', placement: 'top' } },
  props: {
    content: {
      type: 'string',
      category: 'Content',
      label: 'Content',
      authoring: { authority: 'instance' },
    },
    delay: {
      type: 'number',
      category: 'Interaction',
      default: 150,
      label: 'Delay',
      authoring: { authority: 'instance' },
    },
    placement: {
      type: 'enum',
      category: 'Layout',
      default: 'top',
      enum: ['top', 'bottom'],
      label: 'Placement',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
