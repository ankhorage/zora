import React from 'react';
import { AssetRegistry, PixelRatio, Platform } from 'react-native';

import { isMediaAssetReference } from '@ankhorage/contracts';
import { type MapMarkerAppearance as MapsMapMarkerAppearance, MapView } from '@ankhorage/maps';

import type { MapMarkerAppearance, MapMarkerImageSource, MapProps } from '../../../../types/map';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';
import { toMapViewOverlays } from '../../utils/toMapViewOverlays';

const DEFAULT_HEIGHT = 320;

/*** Renders serializable markers, polygons and polylines on the released Ankhorage maps provider for iOS, Android and web.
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
  polygons,
  polylines,
  selectedMarkerId,
  showSelectedSummary = true,
  accessibilityLabel,
  fill = false,
  height,
  web,
  onMarkerPress,
  onCameraChange,
  testID,
}: MapProps) {
  const { theme } = useZoraTheme();
  const [pressedMarkerId, setPressedMarkerId] = React.useState<string | undefined>(undefined);
  const activeMarkerId = selectedMarkerId ?? pressedMarkerId;
  const selectedMarker = showSelectedSummary
    ? markers.find((marker) => marker.id === activeMarkerId)
    : undefined;
  const fillViewport = fill && height === undefined;

  return (
    <View gap="s" style={fillViewport ? { flex: 1, minHeight: 0 } : undefined} testID={testID}>
      <View
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="image"
        style={fillViewport ? { flex: 1, minHeight: 0 } : { height: height ?? DEFAULT_HEIGHT }}
      >
        <MapView
          {...(camera === undefined ? {} : { initialCamera: camera })}
          {...(cameraTarget === undefined ? {} : { cameraTarget })}
          {...(activeMarkerId === undefined ? {} : { selectedMarkerId: activeMarkerId })}
          {...(native === undefined ? {} : { native })}
          {...(web === undefined ? {} : { web })}
          {...toMapViewOverlays({ theme, polygons, polylines })}
          interactive={interactionPolicy !== 'passive'}
          markers={markers.map(({ id, latitude, longitude, title, description, appearance }) => {
            const resolvedAppearance = resolveMapMarkerAppearance(appearance);
            return {
              id,
              coordinate: { latitude, longitude },
              ...(title === undefined ? {} : { title }),
              ...(description === undefined ? {} : { description }),
              ...(resolvedAppearance === undefined ? {} : { appearance: resolvedAppearance }),
            };
          })}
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

/*** Map ZORA's portable marker artwork input onto the released Maps string-only contract. */
function resolveMapMarkerAppearance(
  appearance: MapMarkerAppearance | undefined,
): MapsMapMarkerAppearance | undefined {
  if (appearance === undefined) return undefined;
  const imageUri = resolveMapMarkerImageUri(appearance.imageUri);
  const selectedImageUri = resolveMapMarkerImageUri(appearance.selectedImageUri);
  if (imageUri === undefined || selectedImageUri === undefined) return undefined;
  return {
    imageUri,
    selectedImageUri,
    ...(appearance.anchor === undefined ? {} : { anchor: appearance.anchor }),
  };
}

/*** Normalize an already-resolved Runtime image payload to the platform-specific Maps image key. */
function resolveMapMarkerImageUri(source: MapMarkerImageSource | undefined): string | undefined {
  if (source === undefined) return undefined;
  if (typeof source === 'string') return source;
  if (typeof source === 'number') {
    if (Platform.OS !== 'web') return String(source);
    const asset = AssetRegistry.getAssetByID(source);
    const scale = asset.scales.reduce((closest, candidate) =>
      Math.abs(candidate - PixelRatio.get()) < Math.abs(closest - PixelRatio.get())
        ? candidate
        : closest,
    );
    const suffix = scale === 1 ? '' : `@${scale}x`;
    return `${asset.httpServerLocation}/${asset.name}${suffix}.${asset.type}`;
  }
  if (isMediaAssetReference(source) || Platform.OS !== 'web') return undefined;
  return typeof source.uri === 'string' ? source.uri : undefined;
}
