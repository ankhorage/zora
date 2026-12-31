import { expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import { createTheme } from '@ankhorage/surface/theme';

import type { MapProps } from '../../../../types/map';

interface CapturedMapViewProps {
  markers: readonly {
    coordinate: { latitude: number; longitude: number };
    id: string;
    appearance?: unknown;
  }[];
  cameraTarget?: unknown;
  initialCamera?: unknown;
  interactive?: boolean;
  native?: unknown;
  polygons?: unknown;
  polylines?: unknown;
  selectedMarkerId?: string;
  onCameraChange: (event: { camera: { center: { latitude: number; longitude: number } } }) => void;
  onMarkerPress: (event: { marker: { id: string } }) => void;
}

const captured: { current: CapturedMapViewProps | undefined } = { current: undefined };
const platform = { OS: 'native' };

await mock.module('@ankhorage/maps', () => ({
  MapView: (props: CapturedMapViewProps) => {
    captured.current = props;
    return null;
  },
}));

await mock.module('react-native', () => ({
  AssetRegistry: {
    getAssetByID: (id: number) =>
      id === 41
        ? { httpServerLocation: '/assets', name: 'bundled', scales: [1, 2], type: 'png' }
        : undefined,
  },
  PixelRatio: { get: () => 2 },
  Platform: platform,
}));

const themeMode = { harmony: 'analogous', primaryColor: '#3366ff' } as const;
const theme = createTheme({ id: 'map', name: 'Map', light: themeMode, dark: themeMode }, 'light');

await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme }),
}));

await mock.module('../../../layout/public', () => ({
  View: ({ children, style }: React.PropsWithChildren<{ style?: unknown }>) => (
    <div data-view-style={JSON.stringify(style)}>{children}</div>
  ),
}));

await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: (props: P) => null | React.ReactElement) => Component,
}));

const { Map } = await import('./Map');

const markers: MapProps['markers'] = [
  { description: 'First', id: 'a', latitude: 1, longitude: 2, title: 'Alpha' },
  { id: 'b', latitude: 3, longitude: 4 },
];

function renderMap(props: MapProps) {
  const browser = new Window();
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    window: browser,
    document: browser.document,
  });
  const host = browser.document.createElement('div');
  const root = createRoot(host as unknown as Element);
  act(() => {
    root.render(<Map testID="map" {...props} />);
  });
  const press = (id: string) => {
    act(() => {
      captured.current?.onMarkerPress({ marker: { id } });
    });
  };
  const moveCamera = () => {
    act(() => {
      captured.current?.onCameraChange({ camera: { center: { latitude: 5, longitude: 6 } } });
    });
  };
  return { host, press, moveCamera, unmount: () => act(() => root.unmount()) };
}

test('maps serializable markers to coordinates and omits absent text', () => {
  const view = renderMap({ markers });

  expect(captured.current?.markers).toEqual([
    { id: 'a', coordinate: { latitude: 1, longitude: 2 }, title: 'Alpha', description: 'First' },
    { id: 'b', coordinate: { latitude: 3, longitude: 4 } },
  ]);
  view.unmount();
});

test('fills the parent-allocated viewport without a fixed map height', () => {
  const view = renderMap({ fill: true, markers });

  expect(view.host.querySelectorAll('[data-view-style]')[0]?.getAttribute('data-view-style')).toBe(
    JSON.stringify({ flex: 1, minHeight: 0 }),
  );
  expect(view.host.querySelectorAll('[data-view-style]')[1]?.getAttribute('data-view-style')).toBe(
    JSON.stringify({ flex: 1, minHeight: 0 }),
  );
  expect(captured.current?.markers).toHaveLength(2);
  view.unmount();
});

test('keeps numeric and default heights when fill is absent or height is explicit', () => {
  const defaultView = renderMap({});
  expect(defaultView.host.querySelector('[data-view-style]')?.getAttribute('data-view-style')).toBe(
    JSON.stringify({ height: 320 }),
  );
  defaultView.unmount();

  const explicitView = renderMap({ fill: true, height: 480 });
  expect(
    explicitView.host.querySelector('[data-view-style]')?.getAttribute('data-view-style'),
  ).toBe(JSON.stringify({ height: 480 }));
  explicitView.unmount();
});

test('marker press selects the marker and emits its id when enabled', () => {
  const events: unknown[] = [];
  const view = renderMap({ markers, onMarkerPress: (event) => events.push(event) });

  view.press('a');

  expect(events).toEqual([{ id: 'a' }]);
  expect(view.host.textContent).toContain('Alpha');
  expect(view.host.textContent).toContain('First');
  view.unmount();
});

test('passive interactionPolicy neither selects nor emits on marker press', () => {
  const events: unknown[] = [];
  const view = renderMap({
    markers,
    interactionPolicy: 'passive',
    onMarkerPress: (event) => events.push(event),
  });

  view.press('a');

  expect(events).toEqual([]);
  expect(captured.current?.interactive).toBe(false);
  expect(view.host.textContent).not.toContain('Alpha');
  view.unmount();
});

test('selectedMarkerId highlights its marker and overrides press selection', () => {
  const view = renderMap({ markers, selectedMarkerId: 'b' });

  view.press('a');

  expect(view.host.textContent).toContain('b');
  expect(view.host.textContent).not.toContain('Alpha');
  view.unmount();
});

test('camera changes are emitted when enabled', () => {
  const events: unknown[] = [];
  const view = renderMap({ markers, onCameraChange: (event) => events.push(event) });

  view.moveCamera();

  expect(events).toEqual([{ latitude: 5, longitude: 6 }]);
  view.unmount();
});

test('passive interactionPolicy does not emit camera changes', () => {
  const events: unknown[] = [];
  const view = renderMap({
    markers,
    interactionPolicy: 'passive',
    onCameraChange: (event) => events.push(event),
  });

  view.moveCamera();

  expect(events).toEqual([]);
  view.unmount();
});

test('maps direct and resolved marker artwork to the Maps contract and presents the pressed marker', () => {
  const appearance = { imageUri: 'pin.png', selectedImageUri: 'pin-selected.png' };
  const native = { markerImages: {} };
  const view = renderMap({
    markers: [{ appearance, id: 'a', latitude: 1, longitude: 2 }],
    native,
  });

  expect(captured.current?.markers[0]?.appearance).toEqual(appearance);
  expect(captured.current?.native).toBe(native);
  expect(captured.current?.selectedMarkerId).toBeUndefined();

  view.press('a');

  expect(captured.current?.selectedMarkerId).toBe('a');
  view.unmount();
});

test('uses the Runtime bundled-media key expected by the native marker-image host', () => {
  const view = renderMap({
    markers: [
      {
        appearance: { imageUri: 41, selectedImageUri: 42 },
        id: 'a',
        latitude: 1,
        longitude: 2,
      },
    ],
  });

  expect(captured.current?.markers[0]?.appearance).toEqual({
    imageUri: '41',
    selectedImageUri: '42',
  });
  view.unmount();
});

test('resolves registered web marker images and direct selected artwork', () => {
  platform.OS = 'web';
  try {
    const view = renderMap({
      markers: [
        {
          appearance: {
            imageUri: 41,
            selectedImageUri: { uri: 'selected-marker.png' },
          },
          id: 'a',
          latitude: 1,
          longitude: 2,
        },
      ],
    });

    expect(captured.current?.markers[0]?.appearance).toEqual({
      imageUri: '/assets/bundled@2x.png',
      selectedImageUri: 'selected-marker.png',
    });
    view.unmount();
  } finally {
    platform.OS = 'native';
  }
});

test('keeps the default pin when Runtime leaves either marker image unresolved on web', () => {
  platform.OS = 'web';
  try {
    const view = renderMap({
      markers: [
        {
          appearance: { imageUri: undefined, selectedImageUri: { uri: 'selected-marker.png' } },
          id: 'missing-default',
          latitude: 1,
          longitude: 2,
        },
        {
          appearance: { imageUri: 41, selectedImageUri: undefined },
          id: 'missing-selected',
          latitude: 3,
          longitude: 4,
        },
      ],
    } as MapProps);

    expect(captured.current?.markers.map((marker) => marker.appearance)).toEqual([
      undefined,
      undefined,
    ]);
    view.unmount();
  } finally {
    platform.OS = 'native';
  }
});

test('keeps a default pin when a registered media reference has not resolved yet', () => {
  const view = renderMap({
    markers: [
      {
        appearance: { imageUri: { mediaId: 'marker' }, selectedImageUri: { mediaId: 'selected' } },
        id: 'a',
        latitude: 1,
        longitude: 2,
      },
    ],
  });

  expect(captured.current?.markers[0]?.appearance).toBeUndefined();
  view.unmount();
});

test('passes the camera target to the provider, also on passive maps', () => {
  const cameraTarget = { center: { latitude: 1, longitude: 2 }, requestId: 'r1', zoom: 12 };
  const view = renderMap({ cameraTarget, interactionPolicy: 'passive' });

  expect(captured.current?.cameraTarget).toBe(cameraTarget);
  view.unmount();
});

test('showSelectedSummary false suppresses the summary but keeps the selected presentation', () => {
  const events: unknown[] = [];
  const view = renderMap({
    markers,
    showSelectedSummary: false,
    onMarkerPress: (event) => events.push(event),
  });

  view.press('a');

  expect(events).toEqual([{ id: 'a' }]);
  expect(captured.current?.selectedMarkerId).toBe('a');
  expect(view.host.textContent).not.toContain('Alpha');
  view.unmount();
});

test('passes polygon and polyline overlays to the provider with concrete colors', () => {
  const coordinates = [
    { latitude: 1, longitude: 2 },
    { latitude: 3, longitude: 4 },
  ];
  const view = renderMap({
    markers,
    polygons: [{ coordinates, fill: { color: 'primary' }, id: 'area' }],
    polylines: [{ coordinates, id: 'path', line: { color: '#112233', width: 2 } }],
  });

  expect(captured.current?.polygons).toEqual([
    { coordinates, fill: { color: theme.semantics.action.primary.base }, id: 'area' },
  ]);
  expect(captured.current?.polylines).toEqual([
    { coordinates, id: 'path', line: { color: '#112233', width: 2 } },
  ]);
  expect(captured.current?.markers).toHaveLength(2);
  view.unmount();
});

test('omits the overlay props when no overlays are authored', () => {
  const view = renderMap({ markers });

  expect(captured.current).not.toHaveProperty('polygons');
  expect(captured.current).not.toHaveProperty('polylines');
  view.unmount();
});
