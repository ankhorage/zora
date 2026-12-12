import { describe, expect, test } from 'bun:test';

import { viewMeta } from './viewMeta';

describe('View authoring metadata', () => {
  test('exposes ordered background layers as portable serializable item fields', () => {
    const { backgroundLayers } = viewMeta.props;

    expect(backgroundLayers.type).toBe('array');
    expect(backgroundLayers.itemSchema.map((item) => item.key)).toEqual([
      'type',
      'color',
      'source',
      'fit',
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
});
