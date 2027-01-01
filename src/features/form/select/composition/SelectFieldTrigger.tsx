import type React from 'react';

import { useInteractionTarget } from '@ankhorage/surface/geometry-hooks';
import { Pressable } from '@ankhorage/surface/pressable';

import type { SelectProps } from '../../../../types/select';
import { useInFieldButtonSlot } from '../../../button/composition/useInFieldButtonSlot';
import { IconButton } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

import { useSelectControlSize } from './useSelectControlSize';

/***
 * Renders the field-shaped Select trigger. A clearable Select always reserves the clear slot so
 * selecting or clearing never changes the trigger geometry. The clear action is a sibling laid over
 * that slot, so pressing it cannot also open the options.
 */
export function SelectFieldTrigger<TValue extends string>({
  accessibilityLabel,
  displayLabel,
  leading,
  onClear,
  onPress,
  props,
}: SelectFieldTriggerProps<TValue>) {
  const { theme } = useZoraTheme();
  const control = useSelectControlSize(props.compact);
  const target = useInteractionTarget();
  const clearButton = useInFieldButtonSlot(control.size);
  return (
    <View style={{ alignSelf: 'stretch', position: 'relative' }}>
      <Pressable
        accessibilityLabel={accessibilityLabel}
        disabled={props.disabled}
        interactionPolicy={props.interactionPolicy}
        style={{ alignSelf: 'stretch', justifyContent: 'center', minHeight: target.size }}
        testID={props.testID ? `${props.testID}-trigger` : undefined}
        onPress={props.readOnly ? undefined : onPress}
      >
        <View
          align="center"
          bg={props.invalid ? theme.semantics.error.softBg : theme.semantics.neutral.surface}
          borderColor={props.invalid ? theme.semantics.error.base : theme.semantics.neutral.divider}
          borderWidth={control.borderWidth}
          direction="row"
          gap="s"
          minHeight={control.minHeight}
          px={control.paddingHorizontal}
          radius="m"
        >
          {leading}
          <View flex={1} style={{ minWidth: 0 }}>
            <Text
              emphasis={displayLabel ? 'default' : 'muted'}
              numberOfLines={1}
              variant="label"
              weight={props.labelWeight ?? 'semiBold'}
            >
              {displayLabel ?? props.placeholder ?? 'Select'}
            </Text>
          </View>
          {props.clearable ? <View style={{ width: clearButton.width }} /> : null}
          <Icon name="chevron-down" size={control.iconSize} />
        </View>
      </Pressable>
      {onClear ? (
        <View
          style={{
            bottom: 0,
            end:
              control.paddingHorizontal + control.borderWidth + control.iconSize + theme.spacing.s,
            justifyContent: 'center',
            position: 'absolute',
            top: 0,
          }}
        >
          <IconButton
            color="neutral"
            icon={{ name: 'close-circle' }}
            interactionPolicy={props.interactionPolicy}
            label="Clear selection"
            size={clearButton.size}
            testID={props.testID ? `${props.testID}-clear` : undefined}
            variant="ghost"
            onPress={onClear}
          />
        </View>
      ) : null}
    </View>
  );
}

interface SelectFieldTriggerProps<TValue extends string> {
  accessibilityLabel: string;
  displayLabel: string | undefined;
  leading: React.ReactNode;
  onClear: (() => void) | undefined;
  props: SelectProps<TValue>;
  onPress: () => void;
}
