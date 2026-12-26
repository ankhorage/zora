import type { MediaAssetReference } from '@ankhorage/contracts';
import type {
  MapCameraTarget,
  MapNativeConfiguration,
  MapMarkerAppearance as MapsMapMarkerAppearance,
  MapWebConfiguration,
} from '@ankhorage/maps';
import type { RuntimeResolvedMediaValue } from '@ankhorage/runtime';

import type { ZoraBaseProps } from './base';

export interface MapCoordinate {
  latitude: number;
  longitude: number;
}

export interface MapCamera {
  center: MapCoordinate;
  bearing?: number;
  pitch?: number;
  zoom?: number;
}

/** Portable image reference authored in a manifest or supplied by Runtime media resolution. */
export type MapMarkerImageSource = MediaAssetReference | RuntimeResolvedMediaValue;

/** Custom marker artwork authored with registered media or direct image sources. */
export interface MapMarkerAppearance {
  imageUri: MapMarkerImageSource;
  selectedImageUri: MapMarkerImageSource;
  anchor?: MapsMapMarkerAppearance['anchor'];
}

export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  /** Custom marker artwork with its selected presentation. Markers without it use the default pin. */
  appearance?: MapMarkerAppearance;
  description?: string;
  title?: string;
}

export interface MapMarkerPressEvent {
  id: string;
}

export interface MapCameraChangeEvent {
  latitude: number;
  longitude: number;
  zoom?: number;
}

export interface MapProps extends ZoraBaseProps {
  /** Accessible name of the map region. */
  accessibilityLabel?: string;
  /** Initial viewport. The map is uncontrolled after mount. */
  camera?: MapCamera;
  /** Recenters the mounted map once each time `requestId` changes. */
  cameraTarget?: MapCameraTarget;
  height?: number;
  markers?: readonly MapMarker[];
  /** Native marker images loaded by the host application; never part of a manifest. Required on iOS and Android when a marker has an `appearance`; inject it like `web`. */
  native?: MapNativeConfiguration;
  /** Id of the highlighted marker. When omitted, selection follows marker presses. */
  selectedMarkerId?: string;
  /** Set to `false` when the caller composes its own selected-marker content. Defaults to `true`. */
  showSelectedSummary?: boolean;
  /** Web provider configuration owned by the host application; never part of a manifest. Manifest-based hosts inject it via Runtime `resolveNodeProps`. */
  web?: MapWebConfiguration;
  onCameraChange?: (event: MapCameraChangeEvent) => void;
  onMarkerPress?: (event: MapMarkerPressEvent) => void;
}
