import { BOX_PAINT_PROPS, CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { LAYOUT_PROPS } from './constants';

export const scrollViewMeta = {
  name: 'ScrollView',
  category: 'foundation',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  events: {
    refresh: {
      label: 'Refresh',
      eventType: 'scrollView.refresh',
      description: 'Emitted when the native refresh control requests fresh content.',
      payloadFields: [],
    },
  },
  props: {
    ...LAYOUT_PROPS,
    ...BOX_PAINT_PROPS,
    horizontal: { category: 'Layout', default: false, type: 'boolean' },
    refreshing: { category: 'State', default: false, type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
