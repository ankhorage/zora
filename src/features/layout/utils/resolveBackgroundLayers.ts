import type { ViewProps } from '../../../types/layout';

type BackgroundLayers = NonNullable<ViewProps['backgroundLayers']>;
type BackgroundLayer = BackgroundLayers[number];

/*** Drops malformed background layers from untrusted manifest input so Surface only receives renderable ones. */
export function resolveBackgroundLayers(
  layers: ViewProps['backgroundLayers'],
): BackgroundLayers | undefined {
  if (layers === undefined) return undefined;
  if (!Array.isArray(layers)) return [];

  return (layers as readonly unknown[]).filter(isRenderableLayer);
}

/*** Reports whether a layer carries the fields its type requires. */
function isRenderableLayer(layer: unknown): layer is BackgroundLayer {
  if (!isRecord(layer)) return false;

  switch (layer.type) {
    case 'color':
      return isColor(layer.color);
    case 'image':
      return isRenderableImage(layer);
    case 'gradient':
      return isRenderableGradient(layer);
    default:
      return false;
  }
}

/*** Requires a source, and numeric coordinates when a position is present. */
function isRenderableImage({ source, position }: Record<string, unknown>): boolean {
  return source !== undefined && source !== null && (position === undefined || isPoint(position));
}

/*** Requires two or more colors, matching locations when present, and numeric start and end points. */
function isRenderableGradient(layer: Record<string, unknown>): boolean {
  const { colors, locations, start, end } = layer;

  if (!Array.isArray(colors) || colors.length < 2 || !colors.every(isColor)) return false;
  if (
    locations !== undefined &&
    !(
      Array.isArray(locations) &&
      locations.length === colors.length &&
      locations.every(Number.isFinite)
    )
  ) {
    return false;
  }

  return (start === undefined || isPoint(start)) && (end === undefined || isPoint(end));
}

/*** Reports whether a value is a non-empty color string or token. */
function isColor(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

/*** Reports whether a value is a point with finite numeric coordinates. */
function isPoint(value: unknown): boolean {
  return isRecord(value) && Number.isFinite(value.x) && Number.isFinite(value.y);
}

/*** Narrows a value to a plain keyed record. */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
