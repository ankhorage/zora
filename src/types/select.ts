import type { ButtonIconSpec, ButtonLabelWeight } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ImageProps } from './image';

export interface SelectOption<TValue extends string = string> {
  label: string;
  value: TValue;
  disabled?: boolean;
  /** Optional image rendered before this option label and in the trigger when selected. */
  leadingMedia?: ImageProps['source'];
}

export interface SelectProps<TValue extends string = string> extends ZoraBaseProps {
  options: readonly SelectOption<TValue>[];
  /**
   * Shows a clear action inside the trigger while an option with a non-empty value is selected.
   * Its space stays reserved, and it is hidden while disabled or read-only.
   */
  clearable?: boolean;
  /** Uses the compact control height for dense settings surfaces. */
  compact?: boolean;
  /** Initial query when the optional inline search control is uncontrolled. */
  defaultSearchValue?: string;
  defaultValue?: TValue;
  disabled?: boolean;
  errorText?: string;
  helperText?: string;
  invalid?: boolean;
  label?: string;
  /** Optional Surface Button label emphasis; defaults to semiBold. */
  labelWeight?: ButtonLabelWeight;
  /** Optional Surface icon source rendered before the trigger label. */
  leadingIcon?: ButtonIconSpec;
  /**
   * Optional image rendered before the trigger label. A selected option's leadingMedia takes
   * precedence. When present, media takes precedence over leadingIcon.
   */
  leadingMedia?: ImageProps['source'];
  placeholder?: string;
  readOnly?: boolean;
  required?: boolean;
  /** Enables an inline search control that filters the currently supplied options. */
  searchable?: boolean;
  /** Placeholder rendered by the optional inline search control. */
  searchPlaceholder?: string;
  /** Controlled query for the optional inline search control. */
  searchValue?: string;
  testID?: string;
  value?: TValue;
  /** Proposes unsetting the selection. Controlled consumers unset `value`; no value is emitted. */
  onClear?: () => void;
  /** Proposes an updated search query for local filtering or remote discovery. */
  onSearchChange?: (value: string) => void;
  onValueChange?: (value: TValue) => void;
}
