import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraButtonVariant } from './button';
import type { ButtonGroupProps } from './button-group';
import type { ZoraControlSize } from './control';
import type { ZoraColor } from './theme';

export type ActionGroupPresentation = 'text' | 'icon' | 'icon-text';

export interface ActionGroupAction {
  /** Stable identity of the action within its group. */
  id: string;
  /** Visible text for `text` and `icon-text`, accessible label for `icon`. */
  label: string;
  icon?: ButtonIconSpec;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  testID?: string;
}

export interface ActionGroupProps extends ButtonGroupProps {
  /** Declarative actions rendered before any `children`. */
  actions?: readonly ActionGroupAction[];
  /** One presentation shared by every declarative action. */
  presentation?: ActionGroupPresentation;
  variant?: ZoraButtonVariant;
  color?: ZoraColor;
  size?: ZoraControlSize;
}
