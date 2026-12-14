import type * as Surface from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';

export interface TextInputTrailingAction {
  icon: Surface.ButtonIconSpec;
  label: string;
  onPress: () => void;
}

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
      'leadingAccessory' | 'mode' | 'size' | 'themeId' | 'trailingAccessory'
    > {
  leadingIcon?: Surface.ButtonIconSpec;
  size?: ZoraControlSize;
}

export type TextInputProps = TextInputBaseProps & TextInputTrailingProps;
