import type { SelectProps } from '../../../../types/select';
import { Button } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';

import { SelectFieldTrigger } from './SelectFieldTrigger';
import { useSelectControlSize } from './useSelectControlSize';

const SELECT_CHEVRON_ICON = { name: 'chevron-down' } as const;

/*** Renders the shared Select trigger with the resolved option label or placeholder. */
export function SelectTrigger<TValue extends string>({
  displayLabel,
  leadingMedia,
  onClear,
  onPress,
  props,
}: SelectTriggerProps<TValue>) {
  const media = leadingMedia ?? props.leadingMedia;
  const control = useSelectControlSize(props.compact);
  const visibleLabel = displayLabel ?? props.placeholder ?? 'Select';
  // The field label is separate text, so the trigger's accessible name has to carry it too.
  const accessibilityLabel = props.label ? `${props.label}, ${visibleLabel}` : visibleLabel;

  if (media || props.clearable) {
    return (
      <SelectFieldTrigger
        accessibilityLabel={accessibilityLabel}
        displayLabel={displayLabel}
        leading={
          media ? (
            <Image alt="" height={28} radius="s" source={media} width={28} />
          ) : props.leadingIcon ? (
            <Icon {...props.leadingIcon} size={control.iconSize} />
          ) : null
        }
        props={props}
        onClear={onClear}
        onPress={onPress}
      />
    );
  }

  return (
    <Button
      fullWidth
      accessibilityLabel={accessibilityLabel}
      color={props.invalid ? 'danger' : 'neutral'}
      disabled={props.disabled}
      interactionPolicy={props.interactionPolicy}
      labelWeight={props.labelWeight ?? 'semiBold'}
      leadingIcon={props.leadingIcon}
      size={control.size}
      testID={props.testID ? `${props.testID}-trigger` : undefined}
      trailingIcon={SELECT_CHEVRON_ICON}
      variant="outline"
      onPress={props.readOnly ? undefined : onPress}
    >
      {visibleLabel}
    </Button>
  );
}

interface SelectTriggerProps<TValue extends string> {
  displayLabel: string | undefined;
  leadingMedia: SelectProps<TValue>['leadingMedia'];
  props: SelectProps<TValue>;
  onClear?: (() => void) | undefined;
  onPress: () => void;
}
