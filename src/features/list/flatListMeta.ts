import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { LIST_VIRTUALIZATION_DEFAULTS } from './constants/virtualization';

export const flatListMeta = {
  name: 'FlatList',
  category: 'layout',
  directManifestNode: true,
  blueprint: { label: 'Flat list', defaultProps: LIST_VIRTUALIZATION_DEFAULTS },
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description:
    'Virtualized children. Put node.repeat on this list for keyed data and item bindings; bind selection on the child Button/Card press event. Bound the list viewport and avoid nesting in a same-direction ScrollView.',
  events: {
    visibleItemsChange: {
      label: 'Visible items change',
      eventType: 'flatList.visibleItemsChange',
      payloadFields: [{ path: 'keys', type: 'unknown' }],
    },
    refresh: { label: 'Refresh', eventType: 'flatList.refresh', payloadFields: [] },
    endReached: {
      label: 'End reached',
      eventType: 'flatList.endReached',
      payloadFields: [{ path: 'distanceFromEnd', type: 'number' }],
    },
  },
  props: {
    horizontal: { category: 'Layout', type: 'boolean' },
    refreshing: { category: 'State', type: 'boolean' },
    initialNumToRender: { category: 'Virtualization', type: 'number' },
    maxToRenderPerBatch: { category: 'Virtualization', type: 'number' },
    windowSize: { category: 'Virtualization', type: 'number' },
    onEndReachedThreshold: { category: 'Behavior', type: 'number' },
    showsScrollIndicator: { category: 'Style', type: 'boolean' },
    bounces: { category: 'Behavior', type: 'boolean' },
    showSeparators: { category: 'Style', type: 'boolean' },
    headerText: { category: 'Content', type: 'string' },
    footerText: { category: 'Content', type: 'string' },
    emptyText: { category: 'Content', type: 'string' },
  },
} as const satisfies ZoraComponentMeta;
