import {
  DATA_TABLE_ACTIVE_ROW_ID_BINDING,
  DATA_TABLE_FILTERS_BINDING,
  DATA_TABLE_SELECTION_EVENTS,
  DATA_TABLE_TIME_ZONE_BINDING,
} from '../../constants/dataTable';
import type { ZoraComponentMeta } from '../../types/authoring';

import { DATA_TABLE_CELL_DEFINITIONS } from './constants/cellDefinitions';

export const dataTableMeta = {
  name: 'DataTable',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Data table', defaultProps: { rows: [], columns: [], rowKey: 'id' } },
  events: {
    action: {
      label: 'Action',
      eventType: 'dataTable.action',
      payloadFields: [
        { path: 'rowId', type: 'string' },
        { path: 'actionId', type: 'string' },
      ],
    },
    sortChange: {
      label: 'Sort change',
      eventType: 'dataTable.sortChange',
      payloadFields: [
        { path: 'columnId', type: 'string' },
        { path: 'direction', type: 'string' },
      ],
    },
    filterChange: {
      label: 'Filter change',
      eventType: 'dataTable.filterChange',
      payloadFields: [
        { path: 'columnId', type: 'string' },
        { path: 'values', type: 'unknown' },
        { path: 'filters', type: 'record' },
      ],
    },
    selectionChange: {
      label: 'Selection change',
      eventType: 'dataTable.selectionChange',
      payloadFields: [{ label: 'Selected row IDs', path: 'selectedRowIds', type: 'unknown' }],
    },
    rowActivate: {
      label: 'Activate row',
      eventType: 'dataTable.rowActivate',
      payloadFields: [{ label: 'Row ID', path: 'rowId', type: 'string' }],
    },
  },
  bindings: {
    props: {
      rows: {
        label: 'Rows',
        description: 'Reactive serializable rows rendered by the data table.',
        value: { itemType: 'object', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      sort: {
        value: {
          type: 'object',
          fields: [
            { path: 'columnId', type: 'string' },
            { path: 'direction', type: 'string' },
          ],
        },
        acceptsFallback: true,
      },
      selectedRowIds: {
        label: 'Selected row IDs',
        description: 'Controlled stable row identities selected with the checkbox column.',
        value: { type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      filters: DATA_TABLE_FILTERS_BINDING,
      activeRowId: DATA_TABLE_ACTIVE_ROW_ID_BINDING,
      timeZone: DATA_TABLE_TIME_ZONE_BINDING,
    },
    events: DATA_TABLE_SELECTION_EVENTS,
  },
  props: {
    rows: { category: 'Data', type: 'array' },
    rowKey: {
      category: 'Identity',
      format: 'dataField',
      label: 'Row identity field',
      type: 'string',
    },
    columns: {
      type: 'array',
      category: 'Data',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', type: 'string' } },
        { key: 'header', schema: { category: 'Content', type: 'string' } },
        { key: 'accessor', schema: { category: 'Data', format: 'dataField', type: 'string' } },
        {
          key: 'align',
          schema: { type: 'enum', category: 'Layout', enum: ['start', 'center', 'end'] },
        },
        { key: 'width', schema: { category: 'Layout', type: 'number' } },
        { key: 'minWidth', schema: { category: 'Layout', type: 'number' } },
        { key: 'sortable', schema: { category: 'Behavior', type: 'boolean' } },
        { key: 'filterable', schema: { category: 'Behavior', type: 'boolean' } },
        {
          key: 'filterOptions',
          schema: {
            category: 'Behavior',
            label: 'Filter options',
            type: 'array',
            itemSchema: [
              { key: 'value', schema: { category: 'Data', type: 'string' } },
              { key: 'label', schema: { category: 'Content', type: 'string' } },
            ],
          },
        },
        {
          key: 'cell',
          schema: {
            category: 'Content',
            label: 'Portable cell presentation',
            ref: 'cell',
            type: 'object',
          },
        },
      ],
      definitions: DATA_TABLE_CELL_DEFINITIONS,
    },
    selectedRowIds: { category: 'Selection', label: 'Selected row IDs', type: 'array' },
    filters: { category: 'Data', label: 'Column filters', type: 'object' },
    activeRowId: { category: 'Selection', label: 'Active row ID', type: 'string' },
    timeZone: { category: 'Content', label: 'Time zone', type: 'string' },
    loading: { category: 'State', type: 'boolean' },
    loadingRows: { category: 'State', type: 'number' },
    emptyTitle: { category: 'Content', type: 'string' },
    emptyDescription: { category: 'Content', type: 'string' },
    density: { type: 'enum', category: 'Layout', enum: ['comfortable', 'compact'] },
  },
} as const satisfies ZoraComponentMeta;
