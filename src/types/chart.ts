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

/** One serializable categorical observation rendered by BarChart. */
export interface BarChartDatum {
  readonly label: string;
  readonly value: number;
  /** Emphasizes the bar, mutes the others and labels its value. */
  readonly highlighted?: boolean;
}

/** Portable BarChart configuration accepted by an AppManifest component node. */
export interface BarChartManifestProps {
  readonly data: readonly BarChartDatum[];
  readonly height?: number;
  readonly width?: number;
  readonly xAxisLabel?: string;
  readonly yAxisLabel?: string;
}

/** Fixed categorical bar plot over the shared GridView viewport. */
export interface BarChartProps extends ZoraBaseProps, BarChartManifestProps {}
