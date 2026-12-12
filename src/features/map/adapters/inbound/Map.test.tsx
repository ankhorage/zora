import { expect, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { MapProps } from '../../../../types/map';

interface CapturedMapViewProps {
  markers: readonly { id: string; coordinate: { latitude: number; longitude: number } }[];
  initialCamera?: unknown;
  onMarkerPress: (event: { marker: { id: string } }) => void;
}

const captured: { current: CapturedMapViewProps | undefined } = { current: undefined };

await mock.module('@ankhorage/maps', () => ({
  MapView: (props: CapturedMapViewProps) => {
    captured.current = props;
    return null;
  },
}));

await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: (props: P) => React.ReactElement | null) => Component,
}));

const { Map } = await import('./Map');

const markers: MapProps['markers'] = [
  { id: 'a', latitude: 1, longitude: 2, title: 'Alpha', description: 'First' },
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
  return { host, press, unmount: () => act(() => root.unmount()) };
}

test('maps serializable markers to coordinates and omits absent text', () => {
  const view = renderMap({ markers });

  expect(captured.current?.markers).toEqual([
    { id: 'a', coordinate: { latitude: 1, longitude: 2 }, title: 'Alpha', description: 'First' },
    { id: 'b', coordinate: { latitude: 3, longitude: 4 } },
  ]);
  view.unmount();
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
