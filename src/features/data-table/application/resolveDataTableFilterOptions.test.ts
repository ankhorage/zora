import { expect, test } from 'bun:test';

import { resolveDataTableFilterOptions } from './resolveDataTableFilterOptions';

const rows = [{ status: 'failed' }, { status: null }, { status: 'failed' }];

test('derives distinct choices from the rows with the labels of the presenting cell', () => {
  expect(
    resolveDataTableFilterOptions(
      {
        accessor: 'status',
        cell: { kind: 'badge', label: 'status', labels: { failed: 'Failed' } },
        header: 'Status',
        id: 'status',
      },
      rows,
    ),
  ).toEqual([
    { label: 'Failed', value: 'failed' },
    { label: '—', value: '' },
  ]);
});

test('prefers explicitly supplied choices', () => {
  expect(
    resolveDataTableFilterOptions(
      { accessor: 'status', filterOptions: [{ value: 'current' }], header: 'Status', id: 'status' },
      rows,
    ),
  ).toEqual([{ value: 'current' }]);
});
