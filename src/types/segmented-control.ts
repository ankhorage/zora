import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export type SegmentedControlPresentation = 'icon' | 'icon-text' | 'text';

export interface SegmentedControlItem<TValue extends string = string> {
  /** Visible text for `text`/`icon-text`; accessible name for `icon`. */
  label: string;
  value: TValue;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  testID?: string;
}

export interface SegmentedControlProps<TValue extends string = string> extends ZoraBaseProps {
  items: readonly SegmentedControlItem<TValue>[];
  color?: ZoraColorValue;
  disabled?: boolean;
  presentation?: SegmentedControlPresentation;
  size?: ZoraControlSize;
  value?: TValue;
  onValueChange?: (value: TValue) => void;
}
