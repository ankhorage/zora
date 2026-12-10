import React from 'react';

import type {
  SegmentedControlItem,
  SegmentedControlProps,
} from '../../../../types/segmented-control';
import { ActionGroup, Button, IconButton } from '../../../button/public';
import { View } from '../../../layout/public';
import { selectId } from '../../../selection/utils/resolveSelectionNextIds';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
/***
 * Controlled single-selection control for compact mode or value choices.
 *
 * Options render through the shared `ActionGroup` and `Button`; the selected option
 * is the one whose `value` equals the controlled `value`. The presentation is resolved
 * for the whole group: when any option lacks an `icon`, `icon` and `icon-text` fall back
 * to `text` for every option, so the group never mixes presentations or default icons.
 */
export const SegmentedControl = withZoraThemeScope(SegmentedControlInner);

/*** Renders the segmented options inside one action group. */
function SegmentedControlInner<TValue extends string = string>({
  themeId: _themeId,
  mode: _mode,
  testID,
  items,
  value,
  onValueChange,
  presentation: requestedPresentation = 'text',
  color = 'primary',
  size = 'm',
  disabled,
  interactionPolicy,
}: SegmentedControlProps<TValue>) {
  const presentation = items.every((item) => item.icon) ? requestedPresentation : 'text';
  const passive = interactionPolicy === 'passive';
  const selectedIds: readonly string[] = value === undefined ? [] : [value];

  /*** Renders one option with consistent radio semantics in every presentation. */
  const renderItem = (item: SegmentedControlItem<TValue>) => {
    const selected = item.value === value;
    const itemDisabled = disabled === true || item.disabled === true;
    const common = {
      accessibilityRole: 'radio',
      accessibilityState: { checked: selected, disabled: itemDisabled },
      color,
      disabled: itemDisabled,
      interactionPolicy,
      size,
      testID: item.testID,
      variant: selected ? 'solid' : 'outline',
      onPress: () => {
        if (passive || itemDisabled) return;
        const [next] = selectId({ mode: 'single', ids: selectedIds, id: item.value });
        if (next !== value) onValueChange?.(item.value);
      },
    } as const;

    if (presentation === 'icon' && item.icon) {
      return <IconButton key={item.value} {...common} icon={item.icon} label={item.label} />;
    }

    return (
      <Button
        key={item.value}
        {...common}
        leadingIcon={presentation === 'icon-text' ? item.icon : undefined}
      >
        {item.label}
      </Button>
    );
  };

  return (
    <View accessibilityRole="radiogroup" testID={testID}>
      <ActionGroup align="start" gap="xs" orientation="horizontal">
        {items.map(renderItem)}
      </ActionGroup>
    </View>
  );
}
