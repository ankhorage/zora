import type { WaveformData } from '@ankhorage/visualizations';

import type { ZoraBaseProps } from './base';
import type { ZoraColorValue } from './theme';

/** Portable AudioWaveformProgress props accepted by an AppManifest node. */
export interface AudioWaveformProgressManifestProps {
  /** Static or precomputed waveform data, normally supplied through a data-source binding. */
  readonly data: WaveformData;
  readonly accessibilityLabel?: string;
  /** Current position in seconds. */
  readonly currentTime?: number;
  /** Total duration in seconds. */
  readonly duration?: number;
  readonly height?: number;
  readonly playedColor?: ZoraColorValue;
  readonly showTime?: boolean;
  readonly unplayedColor?: ZoraColorValue;
  readonly width?: number;
}

/** Props for ZORA's compact seekable waveform progress composition. */
export interface AudioWaveformProgressProps
  extends AudioWaveformProgressManifestProps, ZoraBaseProps {
  /** Receives the requested position as `time` in seconds. */
  readonly onSeek?: (event: { readonly time: number }) => void;
}
