import type { BarChartDatum } from '../../../types/chart';

interface BarChartGeometry {
  readonly bars: readonly BarChartDatum[];
  readonly x: { readonly max: number; readonly min: number };
  readonly y: { readonly max: number; readonly min: number };
}

/*** Keeps finite values in category order with one world unit per bar and a range including zero. */
export function resolveBarChartGeometry(data: readonly BarChartDatum[]): BarChartGeometry {
  const bars = data.filter((datum) => Number.isFinite(datum.value));
  const values = bars.map((bar) => bar.value);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);

  return {
    bars,
    x: { max: Math.max(1, bars.length), min: 0 },
    y: { max: min === max ? 1 : max, min },
  };
}
