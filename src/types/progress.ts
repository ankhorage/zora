import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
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

export interface ProgressRingProps extends ZoraBaseProps {
  value: number;
  accessibilityLabel?: string;
  accessibilityValueText?: string;
  centerLabel?: string;
  centerValue?: string;
  color?: ZoraColorValue;
  max?: number;
  size?: number;
  thickness?: number;
  trackColor?: ZoraColorValue;
}
