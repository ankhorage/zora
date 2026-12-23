import type { ZoraComponentMeta } from '../../types/authoring';

/** Serializable subset of `TreeItemNode`; row `actions` elements remain React-only. */
const treeNodeItemSchema = [
  { key: 'id', schema: { category: 'Identity', label: 'Node ID', type: 'string' } },
  { key: 'label', schema: { category: 'Content', label: 'Label', type: 'string' } },
  { key: 'meta', schema: { category: 'Content', label: 'Meta', type: 'string' } },
  { key: 'icon', schema: { category: 'Content', label: 'Icon', type: 'object' } },
  { key: 'expandedIcon', schema: { category: 'Content', label: 'Expanded icon', type: 'object' } },
  { key: 'disabled', schema: { category: 'State', label: 'Disabled', type: 'boolean' } },
  // Children are nodes of this same shape; the authoring schema cannot express recursion.
  { key: 'children', schema: { category: 'Data', label: 'Child nodes', type: 'array' } },
] as const;

export const treeItemMeta = {
  name: 'TreeItem',
  category: 'pattern',
  directManifestNode: false,
  allowedChildren: [],
  note: 'Code-only row composed by TreeView from its `nodes` data.',
  props: {},
} as const satisfies ZoraComponentMeta;

export const treeViewMeta = {
  name: 'TreeView',
  category: 'pattern',
  description: 'Displays hierarchical data with controlled selection and expansion.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Tree view', defaultProps: { nodes: [], expansionIndicator: 'folder' } },
  events: {
    selectionChange: {
      label: 'Selection change',
      eventType: 'treeView.selectionChange',
      description: 'Emitted with the selected node IDs that result from a row activation.',
      payloadFields: [{ label: 'Selected node IDs', path: 'selectedIds', type: 'unknown' }],
    },
    expansionChange: {
      label: 'Expansion change',
      eventType: 'treeView.expansionChange',
      description: 'Emitted with the expanded node IDs when a branch is expanded or collapsed.',
      payloadFields: [{ label: 'Expanded node IDs', path: 'expandedIds', type: 'unknown' }],
    },
  },
  bindings: {
    props: {
      nodes: {
        label: 'Nodes',
        description: 'Serializable tree nodes with stable IDs; `children` nests the same shape.',
        value: {
          type: 'array',
          itemType: 'object',
          fields: [
            { label: 'Node ID', path: '[].id', type: 'string' },
            { label: 'Label', path: '[].label', type: 'string' },
            { label: 'Meta', path: '[].meta', type: 'string' },
            { label: 'Icon', path: '[].icon', type: 'object' },
            { label: 'Expanded icon', path: '[].expandedIcon', type: 'object' },
            { label: 'Disabled', path: '[].disabled', type: 'boolean' },
            { label: 'Child nodes', path: '[].children', type: 'array' },
          ],
        },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      selectedIds: {
        label: 'Selected node IDs',
        value: { itemType: 'string', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      expandedIds: {
        label: 'Expanded node IDs',
        value: { itemType: 'string', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    nodes: { category: 'Data', label: 'Nodes', type: 'array', itemSchema: treeNodeItemSchema },
    selectedIds: { category: 'Selection', label: 'Selected node IDs', type: 'array' },
    expandedIds: { category: 'State', label: 'Expanded node IDs', type: 'array' },
    defaultExpandedIds: { category: 'State', label: 'Initially expanded node IDs', type: 'array' },
    expansionIndicator: {
      category: 'Style',
      label: 'Expansion indicator',
      type: 'enum',
      enum: ['folder', 'chevron'],
      default: 'folder',
    },
  },
} as const satisfies ZoraComponentMeta;
