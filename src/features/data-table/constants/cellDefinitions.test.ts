import { expect, test } from 'bun:test';

import type { DataTableCellSpec } from '../../../types/data-table';
import { dataTableMeta } from '../dataTableMeta';

import { DATA_TABLE_CELL_DEFINITIONS } from './cellDefinitions';

interface Row {
  readonly startsAt: string;
}

const dateTimeCell = {
  dateStyle: 'full',
  kind: 'dateTime',
  locale: 'de-CH',
  timeStyle: 'long',
  value: 'startsAt',
  variant: 'caption',
  weight: 'semiBold',
} as const satisfies DataTableCellSpec<Row>;

const variants = DATA_TABLE_CELL_DEFINITIONS.cell?.variants ?? [];
const dateTimeVariant = variants.find(({ value }) => value === 'dateTime');
const dateTimeFields = dateTimeVariant?.fields ?? [];

test('describes every field of the portable dateTime cell', () => {
  const styles = { type: 'enum', enum: ['full', 'long', 'medium', 'short'] } as const;

  expect(dateTimeFields).toEqual([
    { key: 'value', required: true, schema: { format: 'dataField', type: 'string' } },
    { key: 'locale', schema: { type: 'string' } },
    { key: 'dateStyle', schema: { ...styles, default: 'medium' } },
    { key: 'timeStyle', schema: { ...styles, default: 'short' } },
    {
      key: 'variant',
      schema: {
        type: 'enum',
        enum: ['body', 'bodySmall', 'caption', 'code', 'eyebrow', 'label', 'lead'],
      },
    },
    { key: 'weight', schema: { type: 'enum', enum: ['regular', 'medium', 'semiBold', 'bold'] } },
  ]);
});

test('covers a serializable dateTime cell with its published metadata', () => {
  const serialized = JSON.parse(JSON.stringify(dateTimeCell)) as Record<string, string>;
  const { kind, ...props } = serialized;
  const values = new Map(Object.entries(props));

  expect(serialized).toEqual(dateTimeCell);
  expect(kind).toBe(dateTimeVariant?.value ?? '');
  expect(dateTimeFields.map(({ key }) => key).sort()).toEqual(Object.keys(props).sort());
  for (const { key, schema } of dateTimeFields) {
    if (schema.enum) expect(schema.enum).toContain(values.get(key) ?? '');
  }
});

test('lets a stack child resolve to the dateTime variant', () => {
  const stack = variants.find(({ value }) => value === 'stack');
  const children = stack?.fields.find(({ key }) => key === 'children');

  expect(children?.schema.elementSchema).toEqual({ ref: 'cell', type: 'object' });
  expect(dataTableMeta.props.columns.definitions.cell).toBe(DATA_TABLE_CELL_DEFINITIONS.cell);
  expect(dateTimeVariant).toBeDefined();
});
