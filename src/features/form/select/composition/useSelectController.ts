import React from 'react';

import type { SelectProps } from '../../../../types/select';

import { getVisibleSelectOptions } from './getVisibleSelectOptions';

/*** Resolves controlled or uncontrolled Select value state and the selected option. */
export function useSelectController<TValue extends string>(props: SelectProps<TValue>) {
  const {
    defaultSearchValue,
    clearable,
    defaultValue,
    disabled,
    interactionPolicy,
    onClear,
    onSearchChange,
    onValueChange,
    options,
    readOnly,
    searchValue: controlledSearchValue,
    value: controlledValue,
  } = props;
  const [localValue, setLocalValue] = React.useState<TValue | undefined>(defaultValue);
  const [localSearchValue, setLocalSearchValue] = React.useState(defaultSearchValue ?? '');
  const value = controlledValue ?? localValue;
  const searchValue = controlledSearchValue ?? localSearchValue;
  const selectedOption = options.find((option) => option.value === value);
  const visibleOptions = React.useMemo(
    () => getVisibleSelectOptions(options, props.searchable, searchValue),
    [options, props.searchable, searchValue],
  );

  const select = React.useCallback(
    (nextValue: TValue) => {
      if (controlledValue === undefined) setLocalValue(nextValue);
      onValueChange?.(nextValue);
    },
    [controlledValue, onValueChange],
  );

  // The local value is dropped even while controlled, so a parent that unsets `value` in response
  // does not fall back to a stale uncontrolled selection.
  const clear = React.useCallback(() => {
    if (interactionPolicy === 'passive') return;
    setLocalValue(undefined);
    onClear?.();
  }, [interactionPolicy, onClear]);

  const hasSelection = selectedOption !== undefined && selectedOption.value !== '';
  const clearAction = clearable && hasSelection && !disabled && !readOnly ? clear : undefined;

  const search = React.useCallback(
    (nextValue: string) => {
      if (controlledSearchValue === undefined) setLocalSearchValue(nextValue);
      onSearchChange?.(nextValue);
    },
    [controlledSearchValue, onSearchChange],
  );

  return {
    clearAction,
    search,
    searchValue,
    select,
    selectedOption,
    value,
    visibleOptions,
  } as const;
}
