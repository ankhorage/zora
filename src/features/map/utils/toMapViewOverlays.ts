import type { MapViewProps } from '@ankhorage/maps';
import { SURFACE_COLORS } from '@ankhorage/surface/color';
import { resolveSurfaceColor, resolveTextColor, type SurfaceTheme } from '@ankhorage/surface/theme';

import type { MapOverlayColor, MapPolygon, MapPolyline } from '../../../types/map';

interface ToMapViewOverlaysInput {
  polygons: readonly MapPolygon[] | undefined;
  polylines: readonly MapPolyline[] | undefined;
  theme: SurfaceTheme;
}

/*** Maps ZORA polygon and polyline overlays onto the Maps contract with concrete theme colors. */
export function toMapViewOverlays({
  theme,
  polygons,
  polylines,
}: ToMapViewOverlaysInput): Pick<MapViewProps, 'polygons' | 'polylines'> {
  return {
    ...(polygons === undefined
      ? {}
      : {
          polygons: polygons.map(({ id, coordinates, fill, line }) => ({
            id,
            coordinates,
            fill: { color: resolveOverlayColor(theme, fill.color) },
            ...(line === undefined
              ? {}
              : { line: { ...line, color: resolveOverlayColor(theme, line.color) } }),
          })),
        }),
    ...(polylines === undefined
      ? {}
      : {
          polylines: polylines.map(({ id, coordinates, line }) => ({
            id,
            coordinates,
            line: { ...line, color: resolveOverlayColor(theme, line.color) },
          })),
        }),
  };
}

/*** Resolve a theme role or swatch reference to its solid color and keep authored hex colors. */
function resolveOverlayColor(theme: SurfaceTheme, color: MapOverlayColor): string {
  if (typeof color !== 'string') {
    return resolveTextColor(theme, 'default', { color: color.color, step: color.step });
  }
  const role = SURFACE_COLORS.find((candidate) => candidate === color);
  return role === undefined ? color : resolveSurfaceColor(theme, role).base;
}
