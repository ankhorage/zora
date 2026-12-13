import type { ZoraComponentMeta } from '../../types/authoring';

import { flatListMeta } from './flatListMeta';

export const sectionListMeta = {
  ...flatListMeta,
  name: 'SectionList',
  blueprint: {
    label: 'Section list',
    defaultProps: { ...flatListMeta.blueprint.defaultProps, sections: [] },
  },
  description:
    'Virtualized sections of ordered children. Section counts must cover every child exactly once.',
  events: {
    visibleItemsChange: {
      ...flatListMeta.events.visibleItemsChange,
      eventType: 'sectionList.visibleItemsChange',
    },
    refresh: { ...flatListMeta.events.refresh, eventType: 'sectionList.refresh' },
    endReached: { ...flatListMeta.events.endReached, eventType: 'sectionList.endReached' },
  },
  props: {
    ...flatListMeta.props,
    sections: {
      type: 'array',
      category: 'Data',
      itemSchema: [
        { key: 'key', schema: { category: 'Identity', type: 'string' } },
        { key: 'title', schema: { category: 'Content', type: 'string' } },
        { key: 'itemCount', schema: { category: 'Data', type: 'number' } },
      ],
    },
    stickySectionHeadersEnabled: { category: 'Behavior', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
