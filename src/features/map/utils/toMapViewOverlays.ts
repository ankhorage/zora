import type { MapFillStyle as MapsMapFillStyle, MapViewProps } from '@ankhorage/maps';
import { SURFACE_COLORS } from '@ankhorage/surface/color';
import { resolveSurfaceColor, resolveTextColor, type SurfaceTheme } from '@ankhorage/surface/theme';

import type { MapOverlayColor, MapPolygon, MapPolyline } from '../../../types/map';

interface ToMapViewOverlaysInput {
  polygons: readonly MapPolygon[] | undefined;
  polylines: readonly MapPolyline[] | undefined;
  theme: SurfaceTheme;
}

/*** Maps ZORA polygon and polyline overlays onto the Maps contract with concrete theme colors and opacity. */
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
            fill: resolveOverlayPaint(theme, fill.color),
            ...(line === undefined
              ? {}
              : { line: { ...line, ...resolveOverlayPaint(theme, line.color) } }),
          })),
        }),
    ...(polylines === undefined
      ? {}
      : {
          polylines: polylines.map(({ id, coordinates, line }) => ({
            id,
            coordinates,
            line: { ...line, ...resolveOverlayPaint(theme, line.color) },
          })),
        }),
  };
}

/*** Resolve a theme role, swatch reference or hex value into a solid color with a swatch's alpha as opacity. */
function resolveOverlayPaint(
  theme: SurfaceTheme,
  color: MapOverlayColor,
): Pick<MapsMapFillStyle, 'color' | 'opacity'> {
  if (typeof color !== 'string') {
    return {
      color: resolveTextColor(theme, 'default', { color: color.color, step: color.step }),
      ...(color.alpha === undefined ? {} : { opacity: color.alpha }),
    };
  }
  const role = SURFACE_COLORS.find((candidate) => candidate === color);
  return { color: role === undefined ? color : resolveSurfaceColor(theme, role).base };
}
