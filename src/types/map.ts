import type { MapWebConfiguration } from '@ankhorage/maps';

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

export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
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
  height?: number;
  markers?: readonly MapMarker[];
  /** Id of the highlighted marker. When omitted, selection follows marker presses. */
  selectedMarkerId?: string;
  /** Web provider configuration owned by the host application; never part of a manifest. Manifest-based hosts inject it via Runtime `resolveNodeProps`. */
  web?: MapWebConfiguration;
  onCameraChange?: (event: MapCameraChangeEvent) => void;
  onMarkerPress?: (event: MapMarkerPressEvent) => void;
}
