import type { MediaAssetReference, UiComponentColorValue } from '@ankhorage/contracts';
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

/**
 * A theme role, a swatch reference or an opaque `#RRGGBB` color. The `alpha` of a swatch reference
 * sets the opacity of the fill or line that uses it.
 */
export type MapOverlayColor = UiComponentColorValue;

export interface MapFillStyle {
  color: MapOverlayColor;
}

export interface MapLineStyle {
  color: MapOverlayColor;
  /** Width in display points. */
  width?: number;
}

/** A filled, closed geographic boundary. Coordinates repeat the first point at the end. */
export interface MapPolygon {
  coordinates: readonly MapCoordinate[];
  fill: MapFillStyle;
  /** Stable and unique among all map overlays. */
  id: string;
  line?: MapLineStyle;
}

/** A geographic path rendered without a fill. */
export interface MapPolyline {
  coordinates: readonly MapCoordinate[];
  /** Stable and unique among all map overlays. */
  id: string;
  line: MapLineStyle;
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
  /** Fill space allocated by the parent when height is omitted. */
  fill?: boolean;
  /** Height in display points. Defaults to 320 unless fill is true. */
  height?: number;
  markers?: readonly MapMarker[];
  /** Native marker images loaded by the host application; never part of a manifest. Required on iOS and Android when a marker has an `appearance`; inject it like `web`. */
  native?: MapNativeConfiguration;
  /** Filled geographic boundaries drawn on the map. */
  polygons?: readonly MapPolygon[];
  /** Geographic paths drawn on the map. */
  polylines?: readonly MapPolyline[];
  /** Id of the highlighted marker. When omitted, selection follows marker presses. */
  selectedMarkerId?: string;
  /** Set to `false` when the caller composes its own selected-marker content. Defaults to `true`. */
  showSelectedSummary?: boolean;
  /** Web provider configuration owned by the host application; never part of a manifest. Manifest-based hosts inject it via Runtime `resolveNodeProps`. */
  web?: MapWebConfiguration;
  onCameraChange?: (event: MapCameraChangeEvent) => void;
  onMarkerPress?: (event: MapMarkerPressEvent) => void;
}
