import React from 'react';

import { Checkbox } from '@ankhorage/surface/checkbox';

import type { CheckboxGroupOption, CheckboxGroupProps } from '../../../../../types/checkbox';
import { View } from '../../../../layout/public';
import {
  SelectionProvider,
  useSelection,
} from '../../../../selection/adapters/inbound/SelectionProvider';
import { resolveSelectionValues } from '../../../../selection/utils/resolveSelectionValues';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../../typography/public';

/*** Own group membership through the shared selection boundary and lay out its checkboxes. */
function CheckboxGroupInner<TValue extends string>({
  themeId: _themeId,
  mode: _mode,
  value,
  onValueChange,
  options,
  orientation = 'vertical',
  gap = 's',
  color = 'primary',
  size = 'm',
  invalid = false,
  readOnly = false,
  disabled = false,
  testID,
  interactionPolicy,
}: CheckboxGroupProps<TValue>) {
  const candidates = [...value, ...options.map((option) => option.value)];
  const isHorizontal = orientation === 'horizontal';

  return (
    <SelectionProvider
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      mode="multi"
      selectedIds={value}
      onSelectionChange={(ids) => onValueChange(resolveSelectionValues(ids, candidates))}
    >
      <View
        style={{
          flexDirection: isHorizontal ? 'row' : 'column',
          flexWrap: isHorizontal ? 'wrap' : 'nowrap',
        }}
        testID={testID}
      >
        <View
          direction={isHorizontal ? 'row' : 'column'}
          gap={gap}
          wrap={isHorizontal ? 'wrap' : 'nowrap'}
        >
          {options.map((option) => (
            <CheckboxGroupItem
              color={color}
              disabled={disabled || option.disabled === true}
              interactionPolicy={interactionPolicy}
              invalid={invalid}
              key={option.value}
              option={option}
              readOnly={readOnly}
              size={size}
            />
          ))}
        </View>
      </View>
    </SelectionProvider>
  );
}

/***
 * Renders a group of checkboxes for multi-select values.
 */
export const CheckboxGroup = withZoraThemeScope(CheckboxGroupInner);

/*** Bind one checkbox to the group selection. */
function CheckboxGroupItem<TValue extends string>({
  option,
  disabled,
  invalid,
  readOnly,
  size,
  color,
  interactionPolicy,
}: {
  color: NonNullable<CheckboxGroupProps<TValue>['color']>;
  disabled: boolean;
  interactionPolicy: CheckboxGroupProps<TValue>['interactionPolicy'];
  invalid: boolean;
  option: CheckboxGroupOption<TValue>;
  readOnly: boolean;
  size: NonNullable<CheckboxGroupProps<TValue>['size']>;
}) {
  const selection = useSelection();

  return (
    <Checkbox
      checked={selection.isSelected(option.value)}
      color={color}
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      invalid={invalid}
      readOnly={readOnly}
      size={size}
      testID={option.testID}
      onCheckedChange={() => selection.toggle(option.value)}
    >
      <View gap="xs">
        <Text>{option.label}</Text>
        {option.description ? (
          <Text emphasis="muted" variant="caption">
            {option.description}
          </Text>
        ) : null}
      </View>
    </Checkbox>
  );
}
