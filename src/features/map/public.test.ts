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
    'height',
    'inverted',
    'markers',
    'selectedMarkerId',
  ]);
  expect(mapMeta.props.markers.itemSchema.map((item) => item.key)).toEqual([
    'id',
    'latitude',
    'longitude',
    'title',
    'description',
  ]);
});

test('Map exposes only the marker press event with an id payload', () => {
  expect(Object.keys(mapMeta.events)).toEqual(['markerPress']);
  expect(mapMeta.events.markerPress.eventType).toBe('map.markerPress');
  expect(mapMeta.events.markerPress.payloadFields).toEqual([
    { path: 'id', type: 'string', label: 'Marker id' },
  ]);
  expect(ZORA_BINDABLE_COMPONENT_META.Map).toBeUndefined();
});

test('Map keeps provider configuration and callbacks out of manifest metadata', async () => {
  const types = await Bun.file('src/types/map.ts').text();

  expect(Object.keys(mapMeta.props)).not.toContain('web');
  expect(types).toContain('web?: MapWebConfiguration;');
});

test('Map composes the released maps public API and maps marker data', async () => {
  const source = await Bun.file('src/features/map/adapters/inbound/Map.tsx').text();

  expect(source).toContain("import { MapView } from '@ankhorage/maps';");
  expect(source).toContain('coordinate: { latitude, longitude }');
  expect(source).toContain('onMarkerPress?.({ id: marker.id })');
});

test('Map is authorable inside containers and screens', () => {
  const { View, Card, ScreenSection, Screen } = ZORA_COMPONENT_META;

  for (const parent of [View, Card, ScreenSection, Screen]) {
    expect(parent.allowedChildren).toContain('Map');
  }
});
