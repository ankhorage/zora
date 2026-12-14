/** Active-row binding shared by the DataTable authoring and bindable registries. */
export const DATA_TABLE_ACTIVE_ROW_ID_BINDING = {
  label: 'Active row ID',
  description:
    'Controlled stable row identity visibly activated independently of checkbox selection.',
  value: { type: 'string' },
  acceptsFallback: true,
  acceptsTransforms: true,
} as const;

/** Selection and activation events shared by the DataTable authoring and bindable registries. */
export const DATA_TABLE_SELECTION_EVENTS = {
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
