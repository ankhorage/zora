import React from 'react';

import { MapView } from '@ankhorage/maps';

import type { MapProps } from '../../../../types/map';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';

const DEFAULT_HEIGHT = 320;

/*** Renders serializable markers on the released Ankhorage maps provider for iOS, Android and web.
 *
 * Manifest-based hosts supply the web provider configuration (`web.styleUrl`, `web.workerUrl`) and
 * the loaded native marker images (`native.markerImages`) through the Runtime `resolveNodeProps`
 * host boundary; neither is read from the manifest. */
export const Map = withZoraThemeScope(MapInner);

/*** Connects manifest marker data to the maps public API and tracks the selected marker.
 *
 * A passive interaction policy disables provider interaction and suppresses marker and camera events. */
function MapInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  camera,
  cameraTarget,
  markers = [],
  native,
  selectedMarkerId,
  showSelectedSummary = true,
  accessibilityLabel,
  height = DEFAULT_HEIGHT,
  web,
  onMarkerPress,
  onCameraChange,
  testID,
}: MapProps) {
  const [pressedMarkerId, setPressedMarkerId] = React.useState<string | undefined>(undefined);
  const activeMarkerId = selectedMarkerId ?? pressedMarkerId;
  const selectedMarker = showSelectedSummary
    ? markers.find((marker) => marker.id === activeMarkerId)
    : undefined;

  return (
    <View gap="s" testID={testID}>
      <View accessibilityLabel={accessibilityLabel} accessibilityRole="image" style={{ height }}>
        <MapView
          {...(camera === undefined ? {} : { initialCamera: camera })}
          {...(cameraTarget === undefined ? {} : { cameraTarget })}
          {...(activeMarkerId === undefined ? {} : { selectedMarkerId: activeMarkerId })}
          {...(native === undefined ? {} : { native })}
          {...(web === undefined ? {} : { web })}
          interactive={interactionPolicy !== 'passive'}
          markers={markers.map(({ id, latitude, longitude, title, description, appearance }) => ({
            id,
            coordinate: { latitude, longitude },
            ...(title === undefined ? {} : { title }),
            ...(description === undefined ? {} : { description }),
            ...(appearance === undefined ? {} : { appearance }),
          }))}
          style={{ width: '100%', height: '100%' }}
          onCameraChange={({ camera: next }) => {
            if (interactionPolicy === 'passive') return;
            onCameraChange?.({
              latitude: next.center.latitude,
              longitude: next.center.longitude,
              ...(next.zoom === undefined ? {} : { zoom: next.zoom }),
            });
          }}
          onMarkerPress={({ marker }) => {
            if (interactionPolicy === 'passive') return;
            setPressedMarkerId(marker.id);
            onMarkerPress?.({ id: marker.id });
          }}
        />
      </View>
      {selectedMarker === undefined ? null : (
        <View gap="xs" testID={testID === undefined ? undefined : `${testID}-selected`}>
          <Text variant="label">{selectedMarker.title ?? selectedMarker.id}</Text>
          {selectedMarker.description === undefined ? null : (
            <Text emphasis="muted" variant="bodySmall">
              {selectedMarker.description}
            </Text>
          )}
        </View>
      )}
    </View>
  );
}
