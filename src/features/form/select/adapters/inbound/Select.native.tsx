import React from 'react';
import { type ListRenderItemInfo, StyleSheet } from 'react-native';

import type { SelectOption, SelectProps } from '../../../../../types/select';
import { BottomSheetFlatList, useBottomSheet } from '../../../../bottom-sheet/public';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { SelectField } from '../../composition/SelectField';
import { SelectOptionRow } from '../../composition/SelectOptionRow';
import { SelectPresentation } from '../../composition/SelectPresentation';
import { SelectSearchInput } from '../../composition/SelectSearchInput';
import { SelectTrigger } from '../../composition/SelectTrigger';
import { useSelectController } from '../../composition/useSelectController';

const SELECT_SHEET_MAX_HEIGHT = 480;

/*** Renders Select with BottomSheetFlatList presentation on native platforms. */
export const Select = withZoraThemeScope(SelectInner);

/*** Drops the applied theme scope and hands the remaining props to the presentation. */
function SelectInner<TValue extends string = string>({
  themeId: _themeId,
  mode: _mode,
  ...props
}: SelectProps<TValue>) {
  return <SelectPresentation<TValue> Host={SelectSheet} props={props} />;
}

/*** Connects shared Select state and controls to the native BottomSheet host. */
function SelectSheet<TValue extends string = string>({
  props,
}: {
  readonly props: SelectProps<TValue>;
}) {
  const { dismiss, present } = useBottomSheet();
  const [open, setOpen] = React.useState(false);
  const ownsSheet = React.useRef(false);
  const sheetRequestId = React.useRef(0);
  const sheetId = React.useId();
  const { clearAction, search, searchValue, select, selectedOption, value, visibleOptions } =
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

  const claimSheet = React.useCallback(
    (requestId: number) => {
      if (isCurrentSheetRequest(requestId)) ownsSheet.current = true;
    },
    [isCurrentSheetRequest],
  );

  const releaseSheetOwnership = React.useCallback(
    (requestId: number) => {
      if (isCurrentSheetRequest(requestId)) ownsSheet.current = false;
    },
    [isCurrentSheetRequest],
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
        option={item}
        selected={value === item.value}
        testID={testID}
        onSelect={handleSelect}
      />
    ),
    [handleSelect, interactionPolicy, testID, value],
  );

  React.useEffect(() => {
    if (!open || !ownsSheet.current) return;
    ownsSheet.current = true;
    const requestId = sheetRequestId.current + 1;
    sheetRequestId.current = requestId;
    present({
      contentMode: 'direct',
      maxDynamicContentSize: SELECT_SHEET_MAX_HEIGHT,
      content: (
        <SelectSheetContent
          isCurrentRequest={isCurrentSheetRequest}
          key={sheetId}
          listData={listData}
          props={props}
          renderOption={renderOption}
          requestId={requestId}
          search={search}
          searchValue={searchValue}
          onClaim={claimSheet}
          onRelease={releaseSheet}
          onReleaseOwnership={releaseSheetOwnership}
        />
      ),
      onDismiss: releaseSheet,
    });
  }, [
    claimSheet,
    isCurrentSheetRequest,
    listData,
    open,
    present,
    props,
    releaseSheet,
    releaseSheetOwnership,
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

    ownsSheet.current = true;
    setOpen(true);
  }, [disabled, passive, readOnly]);

  return (
    <SelectField props={props}>
      <SelectTrigger
        displayLabel={selectedOption?.label}
        leadingMedia={selectedOption?.leadingMedia}
        props={props}
        onClear={clearAction}
        onPress={openSelect}
      />
    </SelectField>
  );
}

/*** Renders and releases the Select-owned sheet content when another request replaces it. */
function SelectSheetContent<TValue extends string>({
  isCurrentRequest,
  listData,
  onClaim,
  onRelease,
  onReleaseOwnership,
  props,
  renderOption,
  requestId,
  search,
  searchValue,
}: SelectSheetContentProps<TValue>) {
  const mounted = React.useRef(false);

  React.useEffect(() => {
    mounted.current = true;
    onClaim(requestId);

    return () => {
      mounted.current = false;
      onReleaseOwnership(requestId);
      void Promise.resolve().then(() => {
        if (!mounted.current && isCurrentRequest(requestId)) onRelease();
      });
    };
  }, [isCurrentRequest, onClaim, onRelease, onReleaseOwnership, requestId]);

  return (
    <BottomSheetFlatList
      contentContainerStyle={styles.listContent}
      data={listData}
      keyExtractor={(item: SelectOption<TValue>) => item.value}
      ListHeaderComponent={
        <SelectSearchInput props={props} searchValue={searchValue} onSearchChange={search} />
      }
      renderItem={renderOption}
    />
  );
}

interface SelectSheetContentProps<TValue extends string> {
  readonly listData: readonly SelectOption<TValue>[];
  readonly props: SelectProps<TValue>;
  readonly requestId: number;
  readonly searchValue: string;
  readonly isCurrentRequest: (requestId: number) => boolean;
  readonly onClaim: (requestId: number) => void;
  readonly onRelease: () => void;
  readonly onReleaseOwnership: (requestId: number) => void;
  readonly renderOption: (info: ListRenderItemInfo<SelectOption<TValue>>) => React.ReactElement;
  readonly search: (value: string) => void;
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
  },
});
