import React from 'react';

import type { SelectProps } from '../../../../types/select';
import { View } from '../../../layout/public';

import { SelectField } from './SelectField';
import { SelectOptionRow } from './SelectOptionRow';
import { SelectSearchInput } from './SelectSearchInput';
import { SelectTrigger } from './SelectTrigger';
import { useSelectController } from './useSelectController';

/***
 * Expands the Select options in place, so that a Select inside an overlay stays part of that
 * overlay and its scroll container instead of opening a second one.
 */
export function SelectInline<TValue extends string = string>({ props }: SelectInlineProps<TValue>) {
  const [open, setOpen] = React.useState(false);
  const { clearAction, search, searchValue, select, selectedOption, value, visibleOptions } =
    useSelectController(props);
  const { disabled, interactionPolicy, readOnly, testID } = props;

  /*** Toggles the option list unless the Select cannot be changed. */
  const toggle = () => {
    if (disabled || readOnly || interactionPolicy === 'passive') return;
    setOpen((current) => !current);
  };

  /*** Applies one option and collapses the list, leaving the host overlay open. */
  const selectAndCollapse = (nextValue: TValue) => {
    select(nextValue);
    setOpen(false);
  };

  return (
    <SelectField props={props}>
      <SelectTrigger
        displayLabel={selectedOption?.label}
        leadingMedia={selectedOption?.leadingMedia}
        props={props}
        onClear={clearAction}
        onPress={toggle}
      />
      {open ? (
        <View gap="xs" pt="xs">
          <SelectSearchInput props={props} searchValue={searchValue} onSearchChange={search} />
          {visibleOptions.map((option) => (
            <SelectOptionRow
              interactionPolicy={interactionPolicy}
              key={option.value}
              option={option}
              selected={value === option.value}
              testID={testID}
              onSelect={selectAndCollapse}
            />
          ))}
        </View>
      ) : null}
    </SelectField>
  );
}

interface SelectInlineProps<TValue extends string> {
  readonly props: SelectProps<TValue>;
}
