import type * as Surface from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';

/** An interactive icon action rendered inside the input boundary, in either accessory slot. */
export interface TextInputTrailingAction {
  icon: Surface.ButtonIconSpec;
  label: string;
  onPress: () => void;
}

type TextInputLeadingProps =
  | {
      leadingAction?: never;
      leadingIcon?: Surface.ButtonIconSpec;
    }
  | {
      leadingAction?: TextInputTrailingAction;
      leadingIcon?: never;
    };

type TextInputTrailingProps =
  | {
      trailingAction?: never;
      trailingIcon?: Surface.ButtonIconSpec;
    }
  | {
      trailingAction?: TextInputTrailingAction;
      trailingIcon?: never;
    };

interface TextInputBaseProps
  extends
    ZoraBaseProps,
    Omit<
      Surface.TextInputProps,
      | 'leadingAccessory'
      | 'leadingAccessoryWidth'
      | 'mode'
      | 'size'
      | 'themeId'
      | 'trailingAccessory'
      | 'trailingAccessoryWidth'
    > {
  /** Shows a clear action inside the input while it holds a nonempty value. */
  clearable?: boolean;
  /** Accessible label of the clear action. */
  clearLabel?: string;
  size?: ZoraControlSize;
  /** Runs after the clear action has emitted the empty value through `onChangeText`. */
  onClear?: () => void;
}

export type TextInputProps = TextInputBaseProps & TextInputLeadingProps & TextInputTrailingProps;
