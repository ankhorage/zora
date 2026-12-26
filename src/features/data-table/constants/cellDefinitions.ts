import type { UiComponentPropSchema, UiComponentPropValueSchema } from '@ankhorage/contracts';

import { ROLE_COLOR_VALUE } from '../../../constants/authoring';

/** A string that names a row field; the value it points to is not authored here. */
const ROW_FIELD = { format: 'dataField', type: 'string' } as const;

const TEXT_VARIANT = {
  type: 'enum',
  enum: ['body', 'bodySmall', 'caption', 'code', 'eyebrow', 'label', 'lead'],
} as const;

const TEXT_WEIGHT = { type: 'enum', enum: ['regular', 'medium', 'semiBold', 'bold'] } as const;

const DATE_TIME_STYLE_ENUM = ['full', 'long', 'medium', 'short'] as const;

/** The portable cell presentations of a DataTable column, including nested stack cells. */
export const DATA_TABLE_CELL_DEFINITIONS: NonNullable<UiComponentPropSchema['definitions']> = {
  cell: {
    type: 'object',
    discriminator: 'kind',
    variants: [
      {
        value: 'action',
        label: 'Action',
        fields: [
          { key: 'actionId', required: true, schema: { type: 'string' } },
          { key: 'label', required: true, schema: ROW_FIELD },
          { key: 'color', schema: ROLE_COLOR_VALUE },
          { key: 'variant', schema: { type: 'enum', enum: ['solid', 'outline', 'ghost', 'soft'] } },
        ],
      },
      {
        value: 'stack',
        label: 'Stack',
        fields: [
          {
            key: 'children',
            required: true,
            schema: { type: 'array', elementSchema: { ref: 'cell', type: 'object' } },
          },
          { key: 'direction', required: true, schema: { type: 'enum', enum: ['column', 'row'] } },
          {
            key: 'align',
            schema: {
              type: 'enum',
              enum: ['baseline', 'center', 'flex-end', 'flex-start', 'stretch'],
            },
          },
          { key: 'gap', schema: { type: 'enum', enum: ['xxs', 'xs', 's', 'm', 'l'] } },
        ],
      },
      {
        value: 'link',
        label: 'Link',
        fields: [
          { key: 'href', required: true, schema: ROW_FIELD },
          { key: 'label', schema: ROW_FIELD },
          { key: 'variant', schema: TEXT_VARIANT },
        ],
      },
      {
        value: 'badge',
        label: 'Badge',
        fields: [
          { key: 'label', required: true, schema: ROW_FIELD },
          { key: 'color', schema: ROW_FIELD },
          { key: 'colors', schema: { type: 'object' } },
          { key: 'variant', schema: { type: 'enum', enum: ['solid', 'soft', 'outline'] } },
        ],
      },
      {
        value: 'dateTime',
        label: 'Date and time',
        fields: [
          { key: 'value', required: true, schema: ROW_FIELD },
          { key: 'locale', schema: { type: 'string' } },
          {
            key: 'dateStyle',
            schema: { type: 'enum', default: 'medium', enum: DATE_TIME_STYLE_ENUM },
          },
          {
            key: 'timeStyle',
            schema: { type: 'enum', default: 'short', enum: DATE_TIME_STYLE_ENUM },
          },
          { key: 'variant', schema: TEXT_VARIANT },
          { key: 'weight', schema: TEXT_WEIGHT },
        ],
      },
      {
        value: 'icon',
        label: 'Icon',
        fields: [
          { key: 'value', required: true, schema: ROW_FIELD },
          { key: 'icons', required: true, schema: { type: 'object' } },
          { key: 'labels', schema: { type: 'object' } },
        ],
      },
      {
        value: 'image',
        label: 'Image',
        fields: [
          { key: 'source', required: true, schema: ROW_FIELD },
          { key: 'alt', schema: ROW_FIELD },
        ],
      },
      {
        value: 'text',
        label: 'Text',
        fields: [
          { key: 'value', required: true, schema: ROW_FIELD },
          { key: 'variant', schema: TEXT_VARIANT },
          { key: 'weight', schema: TEXT_WEIGHT },
        ],
      },
    ],
  },
} satisfies Readonly<Record<string, UiComponentPropValueSchema>>;
