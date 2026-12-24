import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraButtonVariant } from './button';
import type { ButtonGroupProps } from './button-group';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export type ActionGroupPresentation = 'icon' | 'icon-text' | 'text';

export interface ActionGroupAction {
  /** Stable identity of the action within its group. */
  id: string;
  /** Visible text for `text` and `icon-text`, accessible label for `icon`. */
  label: string;
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
  onPress?: () => void;
}

/** Action of an `icon` or `icon-text` group, which must declare its icon. */
export interface ActionGroupIconAction extends ActionGroupAction {
  icon: ButtonIconSpec;
}

export interface ActionGroupBaseProps extends ButtonGroupProps {
  color?: ZoraColorValue;
  size?: ZoraControlSize;
  variant?: ZoraButtonVariant;
}

/** One presentation shared by every declarative action; icon presentations require icons. */
export type ActionGroupContentProps =
  | {
      /** Declarative actions rendered before any `children`. */
      actions?: readonly ActionGroupAction[];
      presentation?: 'text';
    }
  | {
      presentation: 'icon' | 'icon-text';
      /** Declarative actions rendered before any `children`. */
      actions?: readonly ActionGroupIconAction[];
    };

export type ActionGroupProps = ActionGroupBaseProps & ActionGroupContentProps;
