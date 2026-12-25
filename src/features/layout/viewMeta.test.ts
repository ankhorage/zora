import { describe, expect, test } from 'bun:test';

import { RELATIVE_WIDTH_PROPS, RESPONSIVE_FLEX_ITEM_PROPS, SAFE_AREA_EDGES } from './constants';
import { viewMeta } from './viewMeta';

describe('View authoring metadata', () => {
  test('exposes the serializable safe-area contract with no View edges by default', () => {
    expect(viewMeta.props.safeArea).toEqual({
      type: 'array',
      category: 'Layout',
      label: 'Safe area edges',
      enum: SAFE_AREA_EDGES,
      default: [],
    });
  });

  test('exposes ordered background layers as portable serializable item fields', () => {
    const { backgroundLayers } = viewMeta.props;

    expect(backgroundLayers.type).toBe('array');
    expect(backgroundLayers.itemSchema.map((item) => item.key)).toEqual([
      'type',
      'color',
      'source',
      'fit',
      'position',
      'colors',
      'locations',
      'start',
      'end',
    ]);
    expect(backgroundLayers.itemSchema.find((item) => item.key === 'type')?.schema.enum).toEqual([
      'color',
      'image',
      'gradient',
    ]);
  });

  test('binds the image layer source to portable image media resolved by Runtime', () => {
    const source = viewMeta.props.backgroundLayers.itemSchema.find((item) => item.key === 'source');

    expect(source?.schema).toMatchObject({ type: 'media', mediaKinds: ['image'] });
  });

  test('offers the intrinsic image size as an image layer fit', () => {
    const fit = viewMeta.props.backgroundLayers.itemSchema.find((item) => item.key === 'fit');

    expect(fit?.schema.enum).toEqual(['cover', 'contain', 'stretch', 'center', 'none']);
  });

  test('declares both numeric coordinates of an image position', () => {
    const position = viewMeta.props.backgroundLayers.itemSchema.find(
      (item) => item.key === 'position',
    );

    expect(position?.schema.fields.map((field) => [field.key, field.required])).toEqual([
      ['x', true],
      ['y', true],
    ]);
  });

  test('declares width, minWidth, and maxWidth with the portable spacing size type', () => {
    expect(viewMeta.props.width).toEqual(RELATIVE_WIDTH_PROPS.width);
    expect(viewMeta.props.minWidth).toEqual(RELATIVE_WIDTH_PROPS.minWidth);
    expect(viewMeta.props.maxWidth).toEqual(RELATIVE_WIDTH_PROPS.maxWidth);
    expect(viewMeta.props.width).toEqual({ category: 'Layout', type: 'spacing', responsive: true });
    expect(viewMeta.props.flex.type).toBe('number');
    expect(viewMeta.props.height.type).toBe('number');
  });

  test('declares responsive layout controls that Surface already resolves per breakpoint', () => {
    expect(viewMeta.props.direction.responsive).toBe(true);
    expect(viewMeta.props.align.responsive).toBe(true);
    expect(viewMeta.props.justify.responsive).toBe(true);
    expect(viewMeta.props.wrap.responsive).toBe(true);
  });

  test('declares responsive flex-item values supported by Surface', () => {
    expect(viewMeta.props.flexBasis).toEqual(RESPONSIVE_FLEX_ITEM_PROPS.flexBasis);
    expect(viewMeta.props.flexGrow).toEqual(RESPONSIVE_FLEX_ITEM_PROPS.flexGrow);
    expect(viewMeta.props.flexShrink).toEqual(RESPONSIVE_FLEX_ITEM_PROPS.flexShrink);
  });

  test('declares Surface Show visibility with the portable responsive boolean contract', () => {
    expect(viewMeta.props.when).toEqual({
      category: 'Layout',
      label: 'Visible when',
      responsive: true,
      type: 'boolean',
    });
  });
});
