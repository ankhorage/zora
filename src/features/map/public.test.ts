import { expect, test } from 'bun:test';

import { ZORA_BINDABLE_COMPONENT_META } from '../registry/bindableComponentMeta';
import { ZORA_COMPONENT_META } from '../registry/componentMeta';

import { mapMeta } from './mapMeta';

test('Map is a direct manifest leaf exposing only serializable props', () => {
  expect(ZORA_COMPONENT_META.Map.name).toBe(mapMeta.name);
  expect(mapMeta.directManifestNode).toBe(true);
  expect(mapMeta.allowedChildren).toEqual([]);
  expect(Object.keys(ZORA_COMPONENT_META.Map.props).sort()).toEqual([
    'accessibilityLabel',
    'camera',
    'cameraTarget',
    'fill',
    'height',
    'inverted',
    'markers',
    'polygons',
    'polylines',
    'selectedMarkerId',
    'showSelectedSummary',
  ]);
  expect(mapMeta.props.markers.itemSchema.map((item) => item.key)).toEqual([
    'id',
    'latitude',
    'longitude',
    'title',
    'description',
    'appearance',
  ]);
});

test('Map exposes marker press and camera change events', () => {
  expect(Object.keys(mapMeta.events)).toEqual(['cameraChange', 'markerPress']);
  expect(Object.keys(mapMeta.bindings.events)).toEqual(['cameraChange', 'markerPress']);
  expect(mapMeta.events.cameraChange.eventType).toBe('map.cameraChange');
  expect(mapMeta.events.cameraChange.payloadFields.map((field) => field.path)).toEqual([
    'latitude',
    'longitude',
    'zoom',
  ]);
  expect(mapMeta.events.markerPress.eventType).toBe('map.markerPress');
  expect(mapMeta.events.markerPress.payloadFields).toEqual([
    { path: 'id', type: 'string', label: 'Marker id' },
  ]);
  expect(ZORA_BINDABLE_COMPONENT_META.Map).toBeUndefined();
});

test('Map authors and binds polygon and polyline overlays', () => {
  expect(mapMeta.props.polygons.itemSchema.map((item) => item.key)).toEqual([
    'id',
    'coordinates',
    'fill',
    'line',
  ]);
  expect(mapMeta.props.polylines.itemSchema.map((item) => item.key)).toEqual([
    'id',
    'coordinates',
    'line',
  ]);
  expect(mapMeta.bindings.props.polygons.value).toEqual({ type: 'array' });
  expect(mapMeta.bindings.props.polylines.value).toEqual({ type: 'array' });
});

test('Map binds the camera target and authors marker artwork as image media', () => {
  expect(Object.keys(mapMeta.bindings.props)).toEqual(['cameraTarget', 'polygons', 'polylines']);

  const appearance = mapMeta.props.markers.itemSchema.find((item) => item.key === 'appearance');
  const imageKeys =
    appearance !== undefined && 'itemSchema' in appearance.schema
      ? appearance.schema.itemSchema
          .filter((item) => item.schema.type === 'media')
          .map((item) => item.key)
      : [];

  expect(imageKeys).toEqual(['imageUri', 'selectedImageUri']);
});

test('Map keeps provider configuration and callbacks out of manifest metadata', async () => {
  const types = await Bun.file('src/types/map.ts').text();

  expect(Object.keys(mapMeta.props)).not.toContain('web');
  expect(types).toContain('web?: MapWebConfiguration;');
  expect(Object.keys(mapMeta.props)).not.toContain('native');
  expect(types).toContain('native?: MapNativeConfiguration;');
});

test('Map is authorable inside containers and screens', () => {
  const { View, Card, ScreenSection, Screen } = ZORA_COMPONENT_META;

  for (const parent of [View, Card, ScreenSection, Screen]) {
    expect(parent.allowedChildren).toContain('Map');
  }
});
