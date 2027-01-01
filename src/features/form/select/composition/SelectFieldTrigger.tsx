import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';
import { useInteractionTarget } from '@ankhorage/surface/geometry-hooks';
import { Pressable } from '@ankhorage/surface/pressable';
import { FieldFrame } from '@ankhorage/surface/text-input';

import type { ZoraButtonLabel } from '../../../../types/button';
import type { SelectProps } from '../../../../types/select';
import { useInFieldButtonSlot } from '../../../button/composition/useInFieldButtonSlot';
import { IconButton } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

import { useSelectControlSize } from './useSelectControlSize';

/***
 * Renders the field-shaped selection trigger inside the Surface field frame. A clearable trigger
 * always reserves the clear slot so selecting or clearing never changes its geometry. The clear
 * action is a sibling laid over that slot, so pressing it cannot also open the options.
 */
export function SelectFieldTrigger({
  accessibilityLabel,
  displayLabel,
  leading,
  onClear,
  onPress,
  props,
  trailingIcon = { name: 'chevron-down' },
}: SelectFieldTriggerProps) {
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
        <FieldFrame
          disabled={props.disabled}
          invalid={props.invalid}
          leadingAccessory={leading}
          readOnly={props.readOnly}
          size={control.size}
          trailingAccessory={
            <View align="center" direction="row" gap="s">
              {props.clearable ? <View style={{ width: clearButton.width }} /> : null}
              <Icon {...trailingIcon} size={control.iconSize} />
            </View>
          }
        >
          <View flex={1} style={{ minWidth: 0 }}>
            <Text
              emphasis={displayLabel && !props.disabled ? 'default' : 'muted'}
              numberOfLines={1}
              variant="label"
              weight={props.labelWeight ?? 'semiBold'}
            >
              {displayLabel ?? props.placeholder ?? 'Select'}
            </Text>
          </View>
        </FieldFrame>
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

interface SelectFieldTriggerProps {
  accessibilityLabel: string | undefined;
  displayLabel: undefined | ZoraButtonLabel;
  leading: React.ReactNode;
  onClear: (() => void) | undefined;
  props: Pick<
    SelectProps,
    | 'clearable'
    | 'compact'
    | 'disabled'
    | 'interactionPolicy'
    | 'invalid'
    | 'labelWeight'
    | 'readOnly'
    | 'testID'
  > & { placeholder?: ZoraButtonLabel };
  trailingIcon?: ButtonIconSpec;
  onPress: () => void;
}
