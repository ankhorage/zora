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
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  testID?: string;
}

/** Action of an `icon` or `icon-text` group, which must declare its icon. */
export interface ActionGroupIconAction extends ActionGroupAction {
  icon: ButtonIconSpec;
}

export interface ActionGroupBaseProps extends ButtonGroupProps {
  variant?: ZoraButtonVariant;
  color?: ZoraColor;
  size?: ZoraControlSize;
}

/** One presentation shared by every declarative action; icon presentations require icons. */
export type ActionGroupContentProps =
  | {
      presentation?: 'text';
      /** Declarative actions rendered before any `children`. */
      actions?: readonly ActionGroupAction[];
    }
  | {
      presentation: 'icon' | 'icon-text';
      /** Declarative actions rendered before any `children`. */
      actions?: readonly ActionGroupIconAction[];
    };

export type ActionGroupProps = ActionGroupBaseProps & ActionGroupContentProps;
