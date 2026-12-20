import type { ZoraBaseProps } from './base';

/** One serializable numeric or time-series observation rendered by LineChart. */
export interface LineChartDatum {
  readonly x: number | string;
  readonly y: number;
}

/** Portable LineChart configuration accepted by an AppManifest component node. */
export interface LineChartManifestProps {
  readonly data: readonly LineChartDatum[];
  readonly area?: boolean;
  readonly height?: number;
  readonly width?: number;
  readonly xAxisLabel?: string;
  readonly yAxisLabel?: string;
}

/** Fixed-by-default line or area plot over the shared GridView viewport. */
export interface LineChartProps extends ZoraBaseProps, LineChartManifestProps {}
