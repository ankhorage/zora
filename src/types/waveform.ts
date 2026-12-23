import type { WaveformData, WaveformRange, WaveformStyle } from '@ankhorage/visualizations';

import type { ZoraBaseProps } from './base';
import type { ZoraColorValue } from './theme';

/** Portable Waveform props accepted by an AppManifest node. */
export interface WaveformManifestProps {
  /** Static or precomputed waveform data, normally supplied through a data-source binding. */
  readonly data: WaveformData;
  readonly accessibilityLabel?: string;
  readonly barGap?: number;
  readonly color?: ZoraColorValue;
  readonly height?: number;
  readonly maximumColumns?: number;
  readonly progress?: number;
  readonly progressColor?: ZoraColorValue;
  readonly range?: WaveformRange;
  readonly variant?: WaveformStyle;
  readonly width?: number;
}

/** Props for ZORA's themed Waveform composition over the published visualization renderer. */
export interface WaveformProps extends WaveformManifestProps, ZoraBaseProps {
  /** Receives the normalized displayed interval. */
  readonly onRangeChange?: (range: WaveformRange) => void;
  /** Receives the normalized seek position as `progress` in the inclusive range 0..1. */
  readonly onSeek?: (event: { readonly progress: number }) => void;
}
