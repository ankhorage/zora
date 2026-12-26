import { describe, expect, test } from 'bun:test';

import type { UiComponentPropValueSchema } from '@ankhorage/contracts';

import { ZORA_COLORS } from '../theme/colorModel';

import { ZORA_COMPONENT_META } from './componentMeta';

const PAINT = { scalar: 'paint', swatchReference: true } as const;
const ROLES = { roles: ZORA_COLORS, swatchReference: true } as const;

/*** Lists a schema and every schema nested in it, without following `ref`. */
function listSchemas(
  path: string,
  schema: UiComponentPropValueSchema,
): [string, UiComponentPropValueSchema][] {
  const keyed = [...(schema.itemSchema ?? []), ...(schema.fields ?? [])];
  return [
    [path, schema],
    ...keyed.flatMap((field) => listSchemas(`${path}.${field.key}`, field.schema)),
    ...(schema.elementSchema ? listSchemas(`${path}[]`, schema.elementSchema) : []),
    ...(schema.variants ?? []).flatMap((variant) =>
      variant.fields.flatMap((field) =>
        listSchemas(`${path}<${variant.value}>.${field.key}`, field.schema),
      ),
    ),
  ];
}

const COMPONENTS = new Map(Object.entries(ZORA_COMPONENT_META));

const SCHEMAS = new Map(
  Object.values(ZORA_COMPONENT_META).flatMap(({ name, props }) =>
    Object.entries(props).flatMap(([key, schema]) => [
      ...listSchemas(`${name}.${key}`, schema),
      ...Object.entries(schema.definitions ?? {}).flatMap(([ref, definition]) =>
        listSchemas(`${name}.${key}#${ref}`, definition),
      ),
    ]),
  ),
);

describe('color domain metadata', () => {
  test('declares an accepted domain on every color schema at any depth', () => {
    const missing = [...SCHEMAS]
      .filter(([, schema]) => schema.type === 'color' && !schema.colorDomain)
      .map(([path]) => path);

    expect(missing).toEqual([]);
  });

  test.each([
    'Button.bg',
    'Card.bg',
    'Carousel.controlColor',
    'Gradient.colors[]',
    'Icon.color',
    'View.backgroundLayers.color',
    'View.backgroundLayers.colors[]',
  ])('declares paint values on %s', (path) => {
    expect(SCHEMAS.get(path)).toMatchObject({ type: 'color', colorDomain: PAINT });
  });

  test.each([
    'Text.color',
    'PostCard.author.avatar.color',
    'PostCard.comments.author.avatar.color',
    'ChatListItem.avatar.color',
    'ChatMessageBubble.author.avatar.color',
    'AvatarGroup.items.color',
    'Hero.primaryAction.color',
    'EmptyState.secondaryAction.color',
    'DataTable.columns#cell<action>.color',
  ])('declares roles and swatch references on %s', (path) => {
    expect(SCHEMAS.get(path)).toMatchObject({ type: 'color', colorDomain: ROLES });
  });

  test('keeps the ColorPicker color an opaque hex definition', () => {
    const domain = { scalar: 'opaqueHex' } as const;

    expect(SCHEMAS.get('ColorPicker.primaryColor')).toMatchObject({
      type: 'color',
      colorDomain: domain,
    });
    expect(ZORA_COMPONENT_META.ColorPicker?.bindings?.props?.primaryColor?.value).toEqual({
      type: 'color',
      colorDomain: domain,
    });
  });

  test('distinguishes row field references from color values in DataTable cells', () => {
    expect(SCHEMAS.get('DataTable.columns#cell<badge>.color')).toEqual({
      type: 'string',
      format: 'dataField',
    });
    expect(SCHEMAS.get('DataTable.columns.cell')).toMatchObject({ type: 'object', ref: 'cell' });
    expect(SCHEMAS.get('DataTable.columns#cell<stack>.children[]')).toEqual({
      type: 'object',
      ref: 'cell',
    });
    expect(ZORA_COMPONENT_META.DataTable?.props.columns?.definitions?.cell).toMatchObject({
      discriminator: 'kind',
      variants: ['action', 'stack', 'link', 'badge', 'dateTime', 'icon', 'image', 'text'].map(
        (value) => ({
          value,
        }),
      ),
    });
  });

  test('mirrors color domains on the derived bindings', () => {
    expect(ZORA_COMPONENT_META.Card?.bindings?.props?.bg?.value).toEqual({
      type: 'color',
      colorDomain: PAINT,
    });
    expect(ZORA_COMPONENT_META.Gradient?.bindings?.props?.colors?.value).toEqual({
      type: 'array',
      itemType: 'color',
      colorDomain: PAINT,
    });
  });

  test.each(['Button', 'Checkbox', 'Switch', 'RadioButton', 'Divider', 'PaletteIconButton'])(
    'declares the forwarded border width next to the border color on %s',
    (name) => {
      expect(COMPONENTS.get(name)?.props.borderWidth).toMatchObject({ type: 'number' });
    },
  );
});
