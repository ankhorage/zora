import type { ZoraComponentMeta } from '../../types/authoring';

const explorerProps = {
  items: {
    type: 'array',
    category: 'Data',
    itemSchema: [
      { key: 'id', schema: { category: 'Identity', type: 'string' } },
      {
        key: 'kind',
        schema: {
          type: 'enum',
          category: 'Data',
          enum: ['image', 'video', 'audio', 'document', 'file', 'folder'],
        },
      },
      { key: 'name', schema: { category: 'Content', type: 'string' } },
      { key: 'uri', schema: { category: 'Data', type: 'string' } },
      { key: 'thumbnailUri', schema: { category: 'Media', type: 'string' } },
      { key: 'contentType', schema: { category: 'Data', type: 'string' } },
      { key: 'width', schema: { category: 'Media', type: 'number' } },
      { key: 'height', schema: { category: 'Media', type: 'number' } },
      { key: 'sizeBytes', schema: { category: 'Data', type: 'number' } },
      { key: 'durationSeconds', schema: { category: 'Media', type: 'number' } },
      { key: 'providerId', schema: { category: 'Identity', type: 'string' } },
      { key: 'disabled', schema: { category: 'State', type: 'boolean' } },
    ],
  },
  selectionMode: {
    type: 'enum',
    category: 'Selection',
    enum: ['single', 'multi'],
    default: 'single',
  },
  selectedIds: { category: 'Selection', type: 'array' },
  defaultSelectedIds: { category: 'Selection', type: 'array' },
  width: { category: 'Layout', type: 'number' },
  tileSize: { category: 'Layout', default: 120, type: 'number' },
  height: { category: 'Layout', default: 440, type: 'number' },
  zoom: { category: 'Layout', default: 1, type: 'number' },
  loading: { category: 'State', type: 'boolean' },
  hasMore: { category: 'Paging', type: 'boolean' },
  loadingMore: { category: 'Paging', type: 'boolean' },
  pagingCollectionId: { category: 'Paging', type: 'string' },
  pagingRetryToken: { category: 'Paging', type: 'string' },
  permissionStatus: {
    type: 'enum',
    category: 'Permission',
    enum: ['granted', 'limited', 'denied', 'unavailable'],
    default: 'granted',
  },
  permissionText: { category: 'Permission', type: 'string' },
  errorText: { category: 'State', type: 'string' },
  emptyText: { category: 'Content', type: 'string' },
  disabled: { category: 'State', type: 'boolean' },
  readOnly: { category: 'State', type: 'boolean' },
  onSelectionChange: { category: 'Events', type: 'action' },
  onActivate: { category: 'Events', type: 'action' },
  onLoadMore: { category: 'Events', type: 'action' },
  onRequestPermission: { category: 'Events', type: 'action' },
} as const;

const mediaExplorerProps = {
  ...explorerProps,
  showMetadata: { category: 'Content', default: false, type: 'boolean' },
  thumbnailAspectRatio: { category: 'Layout', default: 1, type: 'number' },
} as const;

const explorerEvents = {
  selectionChange: {
    label: 'Selection change',
    eventType: 'explorer.selectionChange',
    payloadFields: [{ path: 'selectedIds', type: 'unknown' }],
  },
  activate: {
    label: 'Activate item',
    eventType: 'explorer.activate',
    payloadFields: [{ path: 'id', type: 'string' }],
  },
  loadMore: {
    label: 'Load more',
    eventType: 'explorer.loadMore',
    payloadFields: [{ path: 'loadedItemCount', type: 'number' }],
  },
  requestPermission: {
    label: 'Request permission',
    eventType: 'explorer.requestPermission',
    payloadFields: [],
  },
} as const;

/** Framework-bound Explorer is a composition primitive, not a separate manifest shape. */
export const explorerMeta = {
  name: 'Explorer',
  category: 'pattern',
  directManifestNode: false,
  note: 'Shared code-only Explorer composition; MediaExplorer and FileExplorer own manifest representation.',
  allowedChildren: [],
  props: {},
} as const satisfies ZoraComponentMeta;

export const mediaExplorerMeta = {
  name: 'MediaExplorer',
  category: 'pattern',
  description: 'Virtualized media library with normalized selection and activation events.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Media explorer',
    defaultProps: { items: [], selectionMode: 'single', tileSize: 120 },
  },
  events: explorerEvents,
  props: mediaExplorerProps,
} as const satisfies ZoraComponentMeta;

export const fileExplorerMeta = {
  name: 'FileExplorer',
  category: 'pattern',
  description: 'Virtualized file and folder collection with normalized selection and activation.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'File explorer',
    defaultProps: { items: [], selectionMode: 'single', tileSize: 120 },
  },
  events: explorerEvents,
  props: explorerProps,
} as const satisfies ZoraComponentMeta;
