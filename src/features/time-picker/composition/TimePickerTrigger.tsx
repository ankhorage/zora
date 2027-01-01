import type { TimePickerProps } from '../../../types/time-picker';
import { SelectFieldTrigger } from '../../form/select/composition/SelectFieldTrigger';

/*** Renders the shared TimePicker trigger field for native and web hosts. */
export function TimePickerTrigger({
  disabled,
  error,
  formatTime,
  interactionPolicy,
  onPress,
  placeholder = 'Choose time',
  testID,
  value,
}: TimePickerTriggerProps) {
  const displayValue = value ? (formatTime ? formatTime(value) : value) : placeholder;

  return (
    <SelectFieldTrigger
      accessibilityLabel={typeof displayValue === 'string' ? displayValue : undefined}
      displayLabel={value ? displayValue : undefined}
      leading={null}
      props={{ disabled, interactionPolicy, invalid: Boolean(error), placeholder, testID }}
      trailingIcon={{ name: 'chevron-down-outline' }}
      onClear={undefined}
      onPress={onPress}
    />
  );
}

interface TimePickerTriggerProps extends Pick<
  TimePickerProps,
  'disabled' | 'error' | 'formatTime' | 'interactionPolicy' | 'placeholder' | 'testID' | 'value'
> {
  onPress: () => void;
}
