import React from 'react';

import { Popover } from '@ankhorage/surface/popover';

import type { SelectProps } from '../../../../../types/select';
import { View } from '../../../../layout/public';
import { Surface } from '../../../../surface/public';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { SelectField } from '../../composition/SelectField';
import { SelectOptionRow } from '../../composition/SelectOptionRow';
import { SelectOptionsList } from '../../composition/SelectOptionsList';
import { SelectPresentation } from '../../composition/SelectPresentation';
import { SelectSearchInput } from '../../composition/SelectSearchInput';
import { SelectTrigger } from '../../composition/SelectTrigger';
import { useSelectController } from '../../composition/useSelectController';

/*** Renders Select with anchored Popover presentation on web. */
export const Select = withZoraThemeScope(SelectInner);

/*** Drops the applied theme scope and hands the remaining props to the presentation. */
function SelectInner<TValue extends string = string>({
  themeId: _themeId,
  mode: _mode,
  ...props
}: SelectProps<TValue>) {
  return <SelectPresentation<TValue> Host={SelectPopover} props={props} />;
}

/*** Connects shared Select state and controls to the web Popover host. */
function SelectPopover<TValue extends string = string>({
  props,
}: {
  readonly props: SelectProps<TValue>;
}) {
  const [open, setOpen] = React.useState(false);
  const { clearAction, search, searchValue, select, selectedOption, value, visibleOptions } =
    useSelectController(props);
  const { interactionPolicy, testID } = props;

  const selectAndClose = React.useCallback(
    (nextValue: TValue) => {
      select(nextValue);
      setOpen(false);
    },
    [select],
  );

  return (
    <SelectField props={props}>
      <Popover
        anchor={({ toggle }) => (
          <SelectTrigger
            displayLabel={selectedOption?.label}
            leadingMedia={selectedOption?.leadingMedia}
            props={props}
            onClear={clearAction}
            onPress={toggle}
          />
        )}
        interactionPolicy={props.interactionPolicy}
        open={open}
        placement="bottom-start"
        testID={testID ? `${testID}-popover` : undefined}
        onOpenChange={setOpen}
      >
        <Surface variant="raised">
          <View gap="xs" p="xs">
            <SelectSearchInput props={props} searchValue={searchValue} onSearchChange={search} />
            <SelectOptionsList searchable={props.searchable}>
              {visibleOptions.map((option) => (
                <SelectOptionRow
                  interactionPolicy={interactionPolicy}
                  key={option.value}
                  option={option}
                  selected={value === option.value}
                  testID={testID}
                  onSelect={selectAndClose}
                />
              ))}
            </SelectOptionsList>
          </View>
        </Surface>
      </Popover>
    </SelectField>
  );
}
