import type { SpectrogramHistory, SpectrogramScales } from '@ankhorage/visualizations';

import type { ZoraBaseProps } from './base';

/** Portable Spectrogram props accepted by an AppManifest node. */
export interface SpectrogramManifestProps {
  /** Bounded time-frequency history, normally supplied through a data-source binding. */
  readonly data: SpectrogramHistory;
  readonly scales: SpectrogramScales;
  readonly accessibilityLabel?: string;
  readonly height?: number;
  readonly width?: number;
}

/** Props for ZORA's themed Spectrogram composition over the published visualization renderer. */
export interface SpectrogramProps extends SpectrogramManifestProps, ZoraBaseProps {}
