import type { PressableProps } from 'react-native';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonVariant } from './button';
import type { ZoraControlSize } from './control';
import type { ZoraColor } from './theme';

export interface IconButtonProps extends ZoraBaseProps {
  label: string;
  accessibilityRole?: PressableProps['accessibilityRole'];
  accessibilityState?: PressableProps['accessibilityState'];
  color?: ZoraColor;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  iconName?: Extract<ButtonIconSpec, { provider?: 'Ionicons' }>['name'];
  loading?: boolean;
  size?: ZoraControlSize;
  testID?: string;
  variant?: ZoraButtonVariant;
  onPress?: () => void;
}
