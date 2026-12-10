import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColor } from './theme';

export type SegmentedControlPresentation = 'text' | 'icon' | 'icon-text';

export interface SegmentedControlItem<TValue extends string = string> {
  value: TValue;
  /** Visible text for `text`/`icon-text`; accessible name for `icon`. */
  label: string;
  icon?: ButtonIconSpec;
  disabled?: boolean;
  testID?: string;
}

export interface SegmentedControlProps<TValue extends string = string> extends ZoraBaseProps {
  items: readonly SegmentedControlItem<TValue>[];
  value?: TValue;
  onValueChange?: (value: TValue) => void;
  presentation?: SegmentedControlPresentation;
  color?: ZoraColor;
  size?: ZoraControlSize;
  disabled?: boolean;
}
