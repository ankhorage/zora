import type { ZoraComponentMeta } from '../../types/authoring';

const LIST_NOTE =
  'List feature component; collection authoring is represented through List metadata.';

export const listMeta = {
  name: 'List',
  category: 'pattern',
  directManifestNode: false,
  allowedChildren: [],
  note: LIST_NOTE,
  props: {},
} as const satisfies ZoraComponentMeta;

export const listItemMeta = {
  name: 'ListItem',
  category: 'pattern',
  directManifestNode: false,
  allowedChildren: [],
  note: LIST_NOTE,
  events: {
    itemPress: {
      label: 'Item press',
      eventType: 'collection.itemPress',
      description: 'Emitted when a collection item is selected.',
      payloadFields: [
        { label: 'Item ID', path: 'payload.itemId', type: 'string' },
        { label: 'Item', path: 'payload.item', type: 'record' },
      ],
    },
  },
  props: {},
} as const satisfies ZoraComponentMeta;

export const listSectionMeta = {
  name: 'ListSection',
  category: 'pattern',
  directManifestNode: false,
  allowedChildren: [],
  note: LIST_NOTE,
  props: {},
} as const satisfies ZoraComponentMeta;
