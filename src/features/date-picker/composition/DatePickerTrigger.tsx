import { parseLocalDate } from '@ankhorage/utility/date';

import type { DatePickerProps } from '../../../types/date-picker';
import { SelectFieldTrigger } from '../../form/select/composition/SelectFieldTrigger';

/*** Renders the shared DatePicker trigger field for native and web hosts. */
export function DatePickerTrigger({
  disabled,
  error,
  formatDate,
  interactionPolicy,
  onPress,
  placeholder = 'Choose date',
  testID,
  value,
}: DatePickerTriggerProps) {
  const displayValue = value
    ? formatDate
      ? formatDate(value)
      : formatDefaultDate(value)
    : placeholder;

  return (
    <SelectFieldTrigger
      accessibilityLabel={typeof displayValue === 'string' ? displayValue : undefined}
      displayLabel={value ? displayValue : undefined}
      leading={null}
      props={{ disabled, interactionPolicy, invalid: Boolean(error), placeholder, testID }}
      trailingIcon={{ name: 'calendar-outline' }}
      onClear={undefined}
      onPress={onPress}
    />
  );
}

interface DatePickerTriggerProps extends Pick<
  DatePickerProps,
  'disabled' | 'error' | 'formatDate' | 'interactionPolicy' | 'placeholder' | 'testID' | 'value'
> {
  onPress: () => void;
}

/*** Formats a date using the current platform locale when no formatter is supplied. */
function formatDefaultDate(value: string): string {
  return parseLocalDate(value)?.toLocaleDateString() ?? value;
}
