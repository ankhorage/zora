import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export interface ProgressBarProps extends ZoraBaseProps {
  value: number;
  color?: ZoraColorValue;
  label?: string;
  labelPlacement?: 'inside';
  max?: number;
  size?: ZoraControlSize;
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
