import type { MapWebConfiguration } from '@ankhorage/maps';

import type { ZoraBaseProps } from './base';

export interface MapCoordinate {
  latitude: number;
  longitude: number;
}

export interface MapCamera {
  center: MapCoordinate;
  zoom?: number;
  bearing?: number;
  pitch?: number;
}

export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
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
  /** Initial viewport. The map is uncontrolled after mount. */
  camera?: MapCamera;
  markers?: readonly MapMarker[];
  /** Id of the highlighted marker. When omitted, selection follows marker presses. */
  selectedMarkerId?: string;
  /** Accessible name of the map region. */
  accessibilityLabel?: string;
  height?: number;
  /** Web provider configuration owned by the host application; never part of a manifest. Manifest-based hosts inject it via Runtime `resolveNodeProps`. */
  web?: MapWebConfiguration;
  onMarkerPress?: (event: MapMarkerPressEvent) => void;
  onCameraChange?: (event: MapCameraChangeEvent) => void;
}
