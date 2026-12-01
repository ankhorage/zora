import React from 'react';
import { type ListRenderItemInfo, StyleSheet } from 'react-native';

import type { SelectOption, SelectProps } from '../../../../../types/select';
import { BottomSheetFlatList, useBottomSheet } from '../../../../bottom-sheet/public';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { SelectField } from '../../composition/SelectField';
import { SelectOptionRow } from '../../composition/SelectOptionRow';
import { SelectSearchInput } from '../../composition/SelectSearchInput';
import { SelectTrigger } from '../../composition/SelectTrigger';
import { useSelectController } from '../../composition/useSelectController';

const SELECT_SHEET_MAX_HEIGHT = 480;

/*** Renders Select with BottomSheetFlatList presentation on native platforms. */
export const Select = withZoraThemeScope(SelectInner);

/*** Connects shared Select state and controls to the native BottomSheet host. */
function SelectInner<TValue extends string = string>({
  themeId: _themeId,
  mode: _mode,
  ...props
}: SelectProps<TValue>) {
  const { dismiss, present } = useBottomSheet();
  const [open, setOpen] = React.useState(false);
  const ownsSheet = React.useRef(false);
  const sheetRequestId = React.useRef(0);
  const sheetId = React.useId();
  const { search, searchValue, select, selectedOption, value, visibleOptions } =
    useSelectController(props);
  const passive = props.interactionPolicy === 'passive';
  const { disabled, interactionPolicy, readOnly, testID } = props;
  const listData = React.useMemo(() => [...visibleOptions], [visibleOptions]);

  const releaseSheet = React.useCallback(() => {
    ownsSheet.current = false;
    setOpen(false);
  }, []);

  const isCurrentSheetRequest = React.useCallback(
    (requestId: number) => sheetRequestId.current === requestId,
    [],
  );

  const handleSelect = React.useCallback(
    (nextValue: TValue) => {
      select(nextValue);
      releaseSheet();
      dismiss();
    },
    [dismiss, releaseSheet, select],
  );

  const renderOption = React.useCallback(
    ({ item }: ListRenderItemInfo<SelectOption<TValue>>) => (
      <SelectOptionRow
        interactionPolicy={interactionPolicy}
        onSelect={handleSelect}
        option={item}
        selected={value === item.value}
        testID={testID}
      />
    ),
    [handleSelect, interactionPolicy, testID, value],
  );

  React.useEffect(() => {
    if (!open) return;
    ownsSheet.current = true;
    const requestId = sheetRequestId.current + 1;
    sheetRequestId.current = requestId;
    present({
      contentMode: 'direct',
      maxDynamicContentSize: SELECT_SHEET_MAX_HEIGHT,
      content: (
        <SelectSheetContent
          key={sheetId}
          listData={listData}
          isCurrentRequest={isCurrentSheetRequest}
          onRelease={releaseSheet}
          props={props}
          renderOption={renderOption}
          requestId={requestId}
          search={search}
          searchValue={searchValue}
        />
      ),
      onDismiss: releaseSheet,
    });
  }, [
    isCurrentSheetRequest,
    listData,
    open,
    present,
    props,
    releaseSheet,
    renderOption,
    search,
    searchValue,
    sheetId,
  ]);

  React.useEffect(
    () => () => {
      if (ownsSheet.current) dismiss();
    },
    [dismiss],
  );

  const openSelect = React.useCallback(() => {
    if (disabled || readOnly || passive) return;

    setOpen(true);
  }, [disabled, passive, readOnly]);

  return (
    <SelectField props={props}>
      <SelectTrigger
        displayLabel={selectedOption?.label}
        leadingMedia={selectedOption?.leadingMedia}
        onPress={openSelect}
        props={props}
      />
    </SelectField>
  );
}

/*** Renders and releases the Select-owned sheet content when another request replaces it. */
function SelectSheetContent<TValue extends string>({
  isCurrentRequest,
  listData,
  onRelease,
  props,
  renderOption,
  requestId,
  search,
  searchValue,
}: SelectSheetContentProps<TValue>) {
  React.useEffect(
    () => () => {
      void Promise.resolve().then(() => {
        if (isCurrentRequest(requestId)) onRelease();
      });
    },
    [isCurrentRequest, onRelease, requestId],
  );

  return (
    <BottomSheetFlatList
      contentContainerStyle={styles.listContent}
      data={listData}
      keyExtractor={(item: SelectOption<TValue>) => item.value}
      ListHeaderComponent={
        <SelectSearchInput onSearchChange={search} props={props} searchValue={searchValue} />
      }
      renderItem={renderOption}
    />
  );
}

interface SelectSheetContentProps<TValue extends string> {
  readonly isCurrentRequest: (requestId: number) => boolean;
  readonly listData: readonly SelectOption<TValue>[];
  readonly onRelease: () => void;
  readonly props: SelectProps<TValue>;
  readonly renderOption: (info: ListRenderItemInfo<SelectOption<TValue>>) => React.ReactElement;
  readonly requestId: number;
  readonly search: (value: string) => void;
  readonly searchValue: string;
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
  },
});
