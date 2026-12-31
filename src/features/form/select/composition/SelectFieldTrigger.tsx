import type React from 'react';

import { Pressable } from '@ankhorage/surface/pressable';

import type { SelectProps } from '../../../../types/select';
import { IconButton } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

const CHEVRON_SIZE = 18;
const BORDER_WIDTH = 1;

/***
 * Renders the field-shaped Select trigger. A clearable Select always reserves the clear slot so
 * selecting or clearing never changes the trigger geometry. The clear action is a sibling laid over
 * that slot, so pressing it cannot also open the options.
 */
export function SelectFieldTrigger<TValue extends string>({
  displayLabel,
  leading,
  minHeight,
  onClear,
  onPress,
  props,
}: SelectFieldTriggerProps<TValue>) {
  const { theme } = useZoraTheme();
  const paddingToken = props.compact ? 's' : 'sm';
  const inlinePadding = props.compact ? theme.spacing.s : theme.spacing.sm;
  const clearSlotSize = props.compact ? 32 : 40;

  return (
    <View style={{ alignSelf: 'stretch', position: 'relative' }}>
      <Pressable
        accessibilityLabel={displayLabel ?? props.placeholder ?? 'Select'}
        disabled={props.disabled}
        interactionPolicy={props.interactionPolicy}
        style={{ alignSelf: 'stretch' }}
        testID={props.testID ? `${props.testID}-trigger` : undefined}
        onPress={props.readOnly ? undefined : onPress}
      >
        <View
          align="center"
          bg={props.invalid ? theme.semantics.error.softBg : theme.semantics.neutral.surface}
          borderColor={props.invalid ? theme.semantics.error.base : theme.semantics.neutral.divider}
          borderWidth={BORDER_WIDTH}
          direction="row"
          gap="s"
          minHeight={minHeight}
          px={paddingToken}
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
          {props.clearable ? <View style={{ width: clearSlotSize }} /> : null}
          <Icon name="chevron-down" size={CHEVRON_SIZE} />
        </View>
      </Pressable>
      {onClear ? (
        <View
          style={{
            bottom: 0,
            end: inlinePadding + BORDER_WIDTH + CHEVRON_SIZE + theme.spacing.s,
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
            size={props.compact ? 's' : 'm'}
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
  displayLabel: string | undefined;
  leading: React.ReactNode;
  minHeight: number;
  onClear: (() => void) | undefined;
  props: SelectProps<TValue>;
  onPress: () => void;
}
