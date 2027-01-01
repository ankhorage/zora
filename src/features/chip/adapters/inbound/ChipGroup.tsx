import React from 'react';

import type { ChipGroupItem, ChipGroupProps } from '../../../../types/chip-group';
import { View } from '../../../layout/public';
import {
  SelectionProvider,
  useSelection,
} from '../../../selection/adapters/inbound/SelectionProvider';
import { resolveSelectionValues } from '../../../selection/utils/resolveSelectionValues';
import { selectOrReselect } from '../../../selection/utils/selectOrReselect';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Chip } from '../../public';
/***
 * Renders a row or wrap layout of `Chip` items.
 */
export const ChipGroup = withZoraThemeScope(ChipGroupInner);

/*** Own group membership through the shared selection boundary and lay out its chips. */
function ChipGroupInner<TValue extends string = string>({
  themeId: _themeId,
  mode: _mode,
  testID,
  items,
  value,
  onValueChange,
  multiple,
  color = 'neutral',
  size = 's',
  wrap = true,
  disabled,
  interactionPolicy,
}: ChipGroupProps<TValue>) {
  const values: readonly TValue[] =
    value === undefined ? [] : typeof value === 'string' ? [value] : value;
  const candidates = [...values, ...items.map((item) => item.value)];
  const onSelectionChange = (ids: readonly string[]) => {
    const next = resolveSelectionValues(ids, candidates);
    if (multiple) onValueChange?.(next);
    else next.forEach((selected) => onValueChange?.(selected));
  };
  const onReselect = (selected: TValue) => {
    if (!multiple && interactionPolicy !== 'passive') onValueChange?.(selected);
  };

  return (
    <SelectionProvider
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      mode={multiple ? 'multi' : 'single'}
      selectedIds={values}
      onSelectionChange={onSelectionChange}
    >
      <View align="center" direction="row" gap="s" testID={testID} wrap={wrap ? 'wrap' : 'nowrap'}>
        {items.map((item) => (
          <ChipGroupOption
            color={color}
            disabled={disabled === true || item.disabled === true}
            interactionPolicy={interactionPolicy}
            item={item}
            key={item.value}
            size={size}
            onReselect={onReselect}
          />
        ))}
      </View>
    </SelectionProvider>
  );
}

/*** Bind one chip to the group selection without changing Chip presentation. */
function ChipGroupOption<TValue extends string>({
  item,
  color,
  disabled,
  interactionPolicy,
  size,
  onReselect,
}: Pick<ChipGroupProps<TValue>, 'interactionPolicy'> & {
  color: NonNullable<ChipGroupProps<TValue>['color']>;
  disabled: boolean;
  item: ChipGroupItem<TValue>;
  size: NonNullable<ChipGroupProps<TValue>['size']>;
  onReselect: (value: TValue) => void;
}) {
  const selection = useSelection();
  const handlePress = () => {
    if (selection.mode === 'multi') selection.toggle(item.value);
    else selectOrReselect(selection, item.value, () => onReselect(item.value));
  };

  return (
    <Chip
      color={color}
      disabled={disabled}
      icon={item.icon}
      interactionPolicy={interactionPolicy}
      selected={selection.isSelected(item.value)}
      size={size}
      testID={item.testID}
      onPress={handlePress}
    >
      {item.label}
    </Chip>
  );
}
