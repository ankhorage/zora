import type { SpectrumFrequencyBins, SpectrumScale } from '@ankhorage/visualizations';

import type { ZoraBaseProps } from './base';
import type { ZoraColorValue } from './theme';

/** Portable SpectrumAnalyzer props accepted by an AppManifest node. */
export interface SpectrumAnalyzerManifestProps {
  /** Precomputed frequency bins, normally supplied through a data-source binding. */
  readonly data: SpectrumFrequencyBins;
  readonly frequencyScale: SpectrumScale;
  readonly magnitudeScale: SpectrumScale;
  readonly accessibilityLabel?: string;
  readonly barGap?: number;
  readonly color?: ZoraColorValue;
  readonly height?: number;
  readonly width?: number;
}

/** Props for ZORA's themed SpectrumAnalyzer composition over the published visualization renderer. */
export interface SpectrumAnalyzerProps extends SpectrumAnalyzerManifestProps, ZoraBaseProps {}
