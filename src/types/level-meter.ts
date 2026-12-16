import type { LevelMeterScale, LevelMeterState } from '@ankhorage/visualizations';

import type { ZoraBaseProps } from './base';
import type { ZoraColor } from './theme';

/** Portable LevelMeter props accepted by an AppManifest node. */
export interface LevelMeterManifestProps {
  readonly scale: LevelMeterScale;
  /** Processed meter state, normally supplied through a data-source binding. */
  readonly state: LevelMeterState;
  readonly accessibilityLabel?: string;
  readonly color?: ZoraColor;
  readonly height?: number;
  readonly peakColor?: ZoraColor;
  readonly width?: number;
}

/** Props for ZORA's themed LevelMeter composition over the published visualization renderer. */
export interface LevelMeterProps extends LevelMeterManifestProps, ZoraBaseProps {}
