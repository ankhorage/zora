/** Active-row binding shared by the DataTable authoring and bindable registries. */
export const DATA_TABLE_ACTIVE_ROW_ID_BINDING = {
  label: 'Active row ID',
  description:
    'Controlled stable row identity visibly activated independently of checkbox selection.',
  value: { type: 'string' },
  acceptsFallback: true,
  acceptsTransforms: true,
} as const;

/** Time-zone binding shared by the DataTable authoring and bindable registries. */
export const DATA_TABLE_TIME_ZONE_BINDING = {
  label: 'Time zone',
  description: 'IANA time zone applied to date-time cells.',
  value: { type: 'string' },
  acceptsFallback: true,
  acceptsTransforms: true,
} as const;

/** Controlled column-filter binding shared by the DataTable authoring and bindable registries. */
export const DATA_TABLE_FILTERS_BINDING = {
  label: 'Column filters',
  description: 'Controlled selected filter values keyed by column ID.',
  value: { type: 'object' },
  acceptsFallback: true,
  acceptsTransforms: true,
} as const;

/** Selection, activation, filter, and action events shared by the DataTable authoring and bindable registries. */
export const DATA_TABLE_SELECTION_EVENTS = {
  action: {
    label: 'Action',
    payload: {
      eventType: 'dataTable.action',
      fields: [
        { label: 'Row ID', path: 'rowId', type: 'string' },
        { label: 'Action ID', path: 'actionId', type: 'string' },
      ],
    },
  },
  filterChange: {
    label: 'Filter change',
    payload: {
      eventType: 'dataTable.filterChange',
      fields: [
        { label: 'Column ID', path: 'columnId', type: 'string' },
        { label: 'Selected values', path: 'values', type: 'unknown' },
        { label: 'Column filters', path: 'filters', type: 'record' },
      ],
    },
  },
  selectionChange: {
    label: 'Selection change',
    payload: {
      eventType: 'dataTable.selectionChange',
      fields: [{ label: 'Selected row IDs', path: 'selectedRowIds', type: 'unknown' }],
    },
  },
  rowActivate: {
    label: 'Activate row',
    payload: {
      eventType: 'dataTable.rowActivate',
      fields: [{ label: 'Row ID', path: 'rowId', type: 'string' }],
    },
  },
} as const;
