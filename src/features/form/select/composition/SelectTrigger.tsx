import type { SelectProps } from '../../../../types/select';
import { Button } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';

import { SelectFieldTrigger } from './SelectFieldTrigger';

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

  if (media || props.clearable) {
    // A clearable Select keeps the media height whenever an option can bring its own media, so
    // selecting or clearing never changes it.
    const reservesMediaHeight =
      Boolean(media) || props.options.some((option) => Boolean(option.leadingMedia));
    const compactHeight = reservesMediaHeight ? 36 : 32;
    const regularHeight = reservesMediaHeight ? 44 : 40;

    return (
      <SelectFieldTrigger
        displayLabel={displayLabel}
        leading={
          media ? (
            <Image alt="" height={28} radius="s" source={media} width={28} />
          ) : props.leadingIcon ? (
            <Icon {...props.leadingIcon} size={18} />
          ) : null
        }
        minHeight={props.compact ? compactHeight : regularHeight}
        props={props}
        onClear={onClear}
        onPress={onPress}
      />
    );
  }

  return (
    <Button
      fullWidth
      color={props.invalid ? 'danger' : 'neutral'}
      disabled={props.disabled}
      interactionPolicy={props.interactionPolicy}
      labelWeight={props.labelWeight ?? 'semiBold'}
      leadingIcon={props.leadingIcon}
      size={props.compact ? 's' : undefined}
      testID={props.testID ? `${props.testID}-trigger` : undefined}
      trailingIcon={SELECT_CHEVRON_ICON}
      variant="outline"
      onPress={props.readOnly ? undefined : onPress}
    >
      {displayLabel ?? props.placeholder ?? 'Select'}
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
