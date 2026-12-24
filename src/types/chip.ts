import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export interface ChipProps extends ZoraBaseProps {
  children: React.ReactNode;
  color?: ZoraColorValue;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  selected?: boolean;
  size?: ZoraControlSize;
  onPress?: () => void;
}

export interface ChipColors {
  backgroundColor: string;
  borderColor: string;
  contentColor: string;
  opacity?: number;
}

export interface ChipInteractionState {
  disabled: boolean;
  focused: boolean;
  hovered: boolean;
  pressed: boolean;
}
