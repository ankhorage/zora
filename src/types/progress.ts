import type { RoleSemantics, SurfaceTheme } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColor } from './theme';

export interface ProgressBarProps extends ZoraBaseProps {
  value: number;
  color?: ZoraColor;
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
  color?: ZoraColor;
  max?: number;
  size?: number;
  thickness?: number;
  trackColor?: ZoraColor;
}

export function resolveProgressRole(theme: SurfaceTheme, color: ZoraColor): RoleSemantics {
  switch (color) {
    case 'secondary':
      return theme.semantics.secondary;
    case 'tertiary':
      return theme.semantics.accent;
    case 'quaternary':
      return theme.semantics.highlight;
    case 'error':
      return theme.semantics.error;
    case 'info':
      return theme.semantics.info;
    case 'primary':
      return theme.semantics.action.primary;
    case 'danger':
      return theme.semantics.action.danger;
    case 'success':
      return theme.semantics.success;
    case 'warning':
      return theme.semantics.warning;
    case 'neutral':
    default:
      return theme.semantics.action.neutral;
  }
}
