import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { DataTableCellSpec } from '../../../../types/data-table';

await mock.module('react-native', () => ({ Linking: {}, Pressable: () => null }));
await mock.module('../../../badge/public', () => ({
  Badge: ({ children, color }: React.PropsWithChildren<{ readonly color?: string }>) => (
    <span data-color={color}>{children}</span>
  ),
}));
await mock.module('../../../button/public', () => ({ Button: () => null }));
await mock.module('../../../icon/public', () => ({
  Icon: ({ name, provider }: { readonly name: string; readonly provider?: string }) => (
    <i data-name={name} data-provider={provider} />
  ),
}));
await mock.module('../../../image/public', () => ({ Image: () => null }));
await mock.module('../../../layout/public', () => ({
  View: ({
    accessibilityLabel,
    children,
  }: React.PropsWithChildren<{ readonly accessibilityLabel?: string }>) => (
    <div aria-label={accessibilityLabel}>{children}</div>
  ),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { renderDataTableCell } = await import('./renderDataTableCell');

interface Row {
  readonly provider: string;
  readonly status: string;
  readonly tone: string;
}

/*** Renders one portable cell for a row to static markup. */
function renderCell(cell: DataTableCellSpec<Row>, row: Partial<Row>): string {
  return renderToStaticMarkup(
    <>{renderDataTableCell<Row>(cell, row as Row, 'row', undefined, undefined, undefined)}</>,
  );
}

const icon = {
  icons: { instagram: { name: 'instagram', provider: 'FontAwesome6', variant: 'brand' } },
  kind: 'icon',
  labels: { instagram: 'Instagram' },
  value: 'provider',
} as const satisfies DataTableCellSpec<Row>;

const badge = {
  colors: { published: 'success' },
  kind: 'badge',
  label: 'status',
} as const satisfies DataTableCellSpec<Row>;

test('shows the named icon mapped to the row value', () => {
  expect(renderCell(icon, { provider: 'instagram' })).toBe(
    '<div aria-label="Instagram"><i data-name="instagram" data-provider="FontAwesome6"></i></div>',
  );
});

test('renders an unmapped icon value as text', () => {
  expect(renderCell(icon, { provider: 'mastodon' })).toBe('<span>mastodon</span>');
  expect(renderCell(icon, {})).toBe('<span>—</span>');
});

test('colors a badge by its row value', () => {
  expect(renderCell(badge, { status: 'published' })).toBe(
    '<span data-color="success">published</span>',
  );
  expect(renderCell(badge, { status: 'draft' })).toBe('<span>draft</span>');
  expect(renderCell(badge, { status: 'danger' })).toBe('<span data-color="danger">danger</span>');
});

test('keys badge colors by the color field when one is named', () => {
  expect(renderCell({ ...badge, color: 'tone' }, { status: 'draft', tone: 'published' })).toBe(
    '<span data-color="success">draft</span>',
  );
});
