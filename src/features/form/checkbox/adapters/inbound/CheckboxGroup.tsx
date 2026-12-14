import React from 'react';

import { Checkbox } from '@ankhorage/surface/checkbox';

import type { CheckboxGroupOption, CheckboxGroupProps } from '../../../../../types/checkbox';
import { View } from '../../../../layout/public';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../../typography/public';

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
  const selectedValues = new Set(value);
  const isHorizontal = orientation === 'horizontal';

  return (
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
            checked={selectedValues.has(option.value)}
            color={color}
            disabled={disabled || option.disabled === true}
            interactionPolicy={interactionPolicy}
            invalid={invalid}
            key={option.value}
            option={option}
            readOnly={readOnly}
            size={size}
            value={value}
            onValueChange={onValueChange}
          />
        ))}
      </View>
    </View>
  );
}

/***
 * Renders a group of checkboxes for multi-select values.
 */
export const CheckboxGroup = withZoraThemeScope(CheckboxGroupInner);

function CheckboxGroupItem<TValue extends string>({
  option,
  checked,
  disabled,
  invalid,
  readOnly,
  size,
  color,
  value,
  onValueChange,
  interactionPolicy,
}: {
  checked: boolean;
  color: NonNullable<CheckboxGroupProps<TValue>['color']>;
  disabled: boolean;
  interactionPolicy: CheckboxGroupProps<TValue>['interactionPolicy'];
  invalid: boolean;
  option: CheckboxGroupOption<TValue>;
  readOnly: boolean;
  size: NonNullable<CheckboxGroupProps<TValue>['size']>;
  value: readonly TValue[];
  onValueChange: (value: TValue[]) => void;
}) {
  const passive = interactionPolicy === 'passive';

  return (
    <Checkbox
      checked={checked}
      color={color}
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      invalid={invalid}
      readOnly={readOnly}
      size={size}
      testID={option.testID}
      onCheckedChange={(nextChecked) => {
        if (passive) return;
        const nextValue = nextChecked
          ? [...value, option.value]
          : value.filter((currentValue) => currentValue !== option.value);

        onValueChange(nextValue);
      }}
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
