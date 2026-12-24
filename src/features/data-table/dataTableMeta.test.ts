import { expect, test } from 'bun:test';

import { dataTableMeta } from './dataTableMeta';

test('describes serializable controlled selection and row activation manifest events', () => {
  expect(JSON.parse(JSON.stringify(dataTableMeta))).toMatchObject({
    bindings: {
      events: {
        action: { payload: { eventType: 'dataTable.action' } },
        rowActivate: { payload: { eventType: 'dataTable.rowActivate' } },
        selectionChange: { payload: { eventType: 'dataTable.selectionChange' } },
      },
      props: {
        rows: {
          acceptsFallback: true,
          acceptsTransforms: true,
          value: { itemType: 'object', type: 'array' },
        },
        selectedRowIds: { value: { type: 'array' } },
      },
    },
    events: {
      action: {
        payloadFields: [
          { path: 'rowId', type: 'string' },
          { path: 'actionId', type: 'string' },
        ],
      },
      rowActivate: { payloadFields: [{ path: 'rowId', type: 'string' }] },
      selectionChange: { payloadFields: [{ path: 'selectedRowIds', type: 'unknown' }] },
    },
  });
  expect(dataTableMeta.props.columns.itemSchema.find(({ key }) => key === 'cell')).toEqual({
    key: 'cell',
    schema: {
      category: 'Content',
      label: 'Portable cell presentation',
      ref: 'cell',
      type: 'object',
    },
  });
});

test('describes the bindable table-level time zone', () => {
  expect(dataTableMeta.props.timeZone.type).toBe('string');
  expect(dataTableMeta.bindings.props.timeZone).toMatchObject({ value: { type: 'string' } });
});
