import type { LineChartDatum } from '../../../types/chart';

interface LineChartPoint {
  readonly x: number;
  readonly y: number;
}

interface LineChartGeometry {
  readonly points: readonly LineChartPoint[];
  readonly x: { readonly max: number; readonly min: number };
  readonly y: { readonly max: number; readonly min: number };
}

/*** Normalizes serializable numeric or ISO-time values into finite chart geometry and padded ranges. */
export function resolveLineChartGeometry(data: readonly LineChartDatum[]): LineChartGeometry {
  const points = data.flatMap((datum) => {
    const x = typeof datum.x === 'number' ? datum.x : Date.parse(datum.x);
    return Number.isFinite(x) && Number.isFinite(datum.y) ? [{ x, y: datum.y }] : [];
  });
  const xValues = points.map((point) => point.x);
  const yValues = points.map((point) => point.y);

  return {
    points,
    x: resolveRange(xValues),
    y: resolveRange(yValues),
  };
}

/*** Resolves a finite axis range that always leaves a renderable world extent for empty and flat series. */
function resolveRange(values: readonly number[]) {
  const minimum = values.length === 0 ? 0 : Math.min(...values);
  const maximum = values.length === 0 ? 1 : Math.max(...values);
  if (minimum !== maximum) return { max: maximum, min: minimum };

  const padding = Math.max(Math.abs(minimum) * 0.05, 1);
  return { max: maximum + padding, min: minimum - padding };
}
