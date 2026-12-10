import React from 'react';

import type {
  SegmentedControlItem,
  SegmentedControlProps,
} from '../../../../types/segmented-control';
import { ActionGroup, Button, IconButton } from '../../../button/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
/***
 * Controlled single-selection control for compact mode or value choices.
 *
 * Options render through the shared `ActionGroup` and `Button`; the selected option
 * is the one whose `value` equals the controlled `value`.
 */
export const SegmentedControl = withZoraThemeScope(SegmentedControlInner);

function SegmentedControlInner<TValue extends string = string>({
  themeId: _themeId,
  mode: _mode,
  testID,
  items,
  value,
  onValueChange,
  presentation = 'text',
  color = 'primary',
  size = 'm',
  disabled,
  interactionPolicy,
}: SegmentedControlProps<TValue>) {
  const passive = interactionPolicy === 'passive';

  const renderItem = (item: SegmentedControlItem<TValue>) => {
    const selected = item.value === value;
    const variant = selected ? 'solid' : 'outline';
    const itemDisabled = disabled === true || item.disabled === true;
    const handlePress = () => {
      if (passive || itemDisabled || selected) return;
      onValueChange?.(item.value);
    };

    if (presentation === 'icon') {
      return (
        <IconButton
          key={item.value}
          color={color}
          disabled={itemDisabled}
          icon={item.icon}
          interactionPolicy={interactionPolicy}
          label={item.label}
          onPress={handlePress}
          size={size}
          testID={item.testID}
          variant={variant}
        />
      );
    }

    return (
      <Button
        key={item.value}
        accessibilityRole="radio"
        accessibilityState={{ selected, disabled: itemDisabled }}
        color={color}
        disabled={itemDisabled}
        interactionPolicy={interactionPolicy}
        leadingIcon={presentation === 'icon-text' ? item.icon : undefined}
        onPress={handlePress}
        size={size}
        testID={item.testID}
        variant={variant}
      >
        {item.label}
      </Button>
    );
  };

  return (
    <ActionGroup align="start" gap="xs" orientation="horizontal" testID={testID}>
      {items.map(renderItem)}
    </ActionGroup>
  );
}
