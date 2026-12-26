import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { GradientLocations } from './gradient';
import type { ZoraColorValue } from './theme';

export interface ProgressBarProps extends ZoraBaseProps {
  value: number;
  /**
   * Grow the fill from zero when the bar first becomes visible, and transition it again when `value`
   * or `max` changes, over 1s with CSS `ease-in-out` timing. Reduced motion shows the value
   * immediately.
   */
  animated?: boolean;
  color?: ZoraColorValue;
  label?: string;
  labelPlacement?: 'inside';
  max?: number;
  size?: ZoraControlSize;
  /** A swatch reference paints the track exactly; a semantic role paints its soft background. */
  trackColor?: ZoraColorValue;
}

/** A serializable multi-tone fill whose stops run clockwise along the filled arc of the ring. */
export interface ProgressRingGradient {
  readonly colors: readonly [ZoraColorValue, ZoraColorValue, ...ZoraColorValue[]];
  /**
   * The position of each color along the filled arc, ascending from 0 to 1, one per color. Omit for
   * even spacing.
   */
  readonly locations?: GradientLocations;
}

export interface ProgressRingProps extends ZoraBaseProps {
  value: number;
  accessibilityLabel?: string;
  accessibilityValueText?: string;
  centerLabel?: string;
  centerValue?: string;
  color?: ZoraColorValue;
  /** Paints the filled arc with these stops instead of `color`. */
  gradient?: ProgressRingGradient;
  max?: number;
  size?: number;
  thickness?: number;
  trackColor?: ZoraColorValue;
}
