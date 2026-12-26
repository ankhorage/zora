import { expect, test } from 'bun:test';

import { createTheme, resolveTextColor } from '@ankhorage/surface/theme';

import { toMapViewOverlays } from './toMapViewOverlays';

const mode = { harmony: 'analogous', primaryColor: '#3366ff' } as const;
const generated = { strategy: 'generated' } as const;
const theme = createTheme(
  {
    id: 'map',
    name: 'Map',
    light: mode,
    dark: mode,
    colors: { definitions: { ink: '#111111' }, mapping: { light: generated, dark: generated } },
  },
  'light',
);
const coordinates = [{ latitude: 1, longitude: 2 }];
const hex = /^#[0-9a-f]{6}$/i;

test('resolves roles and swatch references to solid hex colors', () => {
  const ink = { color: 'ink', step: 500 } as const;
  const { polygons, polylines } = toMapViewOverlays({
    theme,
    polygons: [
      {
        coordinates,
        fill: { color: 'success' },
        id: 'area',
        line: { color: { ...ink, alpha: 0.4 }, width: 3 },
      },
    ],
    polylines: [{ coordinates, id: 'path', line: { color: 'danger' } }],
  });

  expect(polygons?.[0]?.fill.color).toMatch(hex);
  expect(polygons?.[0]?.fill.color).toBe(theme.semantics.success.base);
  expect(polygons?.[0]?.line).toEqual({
    color: resolveTextColor(theme, 'default', ink),
    width: 3,
  });
  expect(polygons?.[0]?.line?.color).toMatch(hex);
  expect(polylines?.[0]?.line).toEqual({ color: theme.semantics.action.danger.base });
  expect(polylines?.[0]?.line.color).toMatch(hex);
});

test('returns no overlay props without authored overlays', () => {
  expect(toMapViewOverlays({ theme, polygons: undefined, polylines: undefined })).toEqual({});
});
