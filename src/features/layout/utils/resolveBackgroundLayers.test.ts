import { describe, expect, test } from 'bun:test';

import { resolveBackgroundLayers } from './resolveBackgroundLayers';

const gradient = { type: 'gradient', colors: ['#111111', '#222222'] } as const;

describe('resolveBackgroundLayers', () => {
  test('keeps valid layers in order and passes undefined through', () => {
    const layers = [
      { color: '#fff', type: 'color' },
      { source: 'https://example.test/a.png', type: 'image' },
      { ...gradient, locations: [0, 1], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
    ] as const;

    expect(resolveBackgroundLayers(layers)).toEqual(layers);
    expect(resolveBackgroundLayers(undefined)).toBeUndefined();
  });

  test('keeps an intrinsically sized, positioned image layer unchanged', () => {
    const layers = [
      {
        fit: 'none',
        position: { x: 1, y: 0 },
        source: 'https://example.test/a.png',
        type: 'image',
      },
    ] as const;

    expect(resolveBackgroundLayers(layers)).toEqual(layers);
  });

  test.each([
    ['missing colors', { type: 'gradient' }],
    ['a single color', { type: 'gradient', colors: ['#111111'] }],
    ['non-string colors', { type: 'gradient', colors: ['#111111', 3] }],
    ['mismatched locations', { ...gradient, locations: [0] }],
    ['non-numeric locations', { ...gradient, locations: [0, 'x'] }],
    ['a malformed start point', { ...gradient, start: { x: 0 } }],
    ['a malformed end point', { ...gradient, end: 'bottom' }],
    ['an unknown type', { type: 'noise' }],
    ['a non-object entry', 'gradient'],
    ['a color layer without color', { type: 'color' }],
    ['an image layer without source', { type: 'image' }],
    ['a malformed image position', { type: 'image', source: 'a.png', position: { x: 1 } }],
  ])('drops a layer with %s and keeps valid siblings', (_name, layer) => {
    const valid = { color: '#fff', type: 'color' } as const;

    expect(resolveBackgroundLayers([layer, valid] as never)).toEqual([valid]);
  });

  test('renders nothing for a non-array value', () => {
    expect(resolveBackgroundLayers({ type: 'gradient' } as never)).toEqual([]);
  });
});
