import React from 'react';

import { parseLocalDate } from '@ankhorage/utility/date';

import type { DatePickerProps } from '../../../types/date-picker';
import { Button } from '../../button/public';
import { CalendarDateSelectionContext } from '../../calendar/adapters/inbound/CalendarDateSelectionContext';
import { Calendar } from '../../calendar/public';
import { View } from '../../layout/public';
import { PickerHeader } from '../../picker/composition/PickerHeader';

/*** Hosts the shared compact Calendar as a month date selector inside the existing DatePicker overlay surfaces. */
export function DatePickerContent({
  description,
  interactionPolicy,
  label,
  maxDate,
  minDate,
  onDismiss,
  onSelect,
  testID,
  value,
}: DatePickerContentProps) {
  const resolvedMaxDate = React.useMemo(() => parseLocalDate(maxDate), [maxDate]);
  const resolvedMinDate = React.useMemo(() => parseLocalDate(minDate), [minDate]);
  const selectedDate = React.useMemo(() => parseLocalDate(value), [value]);

  return (
    <View gap="m" p="m" testID={testID ? `${testID}-content` : undefined}>
      <PickerHeader description={description} title={label ?? 'Choose date'} />
      <CalendarDateSelectionContext.Provider value>
        <Calendar
          density="compact"
          interactionPolicy={interactionPolicy}
          maxDate={resolvedMaxDate}
          minDate={resolvedMinDate}
          selectedDate={selectedDate ?? null}
          testID={testID}
          onSelectedDateChange={onSelect}
        />
      </CalendarDateSelectionContext.Provider>
      <Button fullWidth interactionPolicy={interactionPolicy} variant="ghost" onPress={onDismiss}>
        Cancel
      </Button>
    </View>
  );
}

interface DatePickerContentProps extends Pick<
  DatePickerProps,
  'description' | 'interactionPolicy' | 'label' | 'maxDate' | 'minDate' | 'testID' | 'value'
> {
  onDismiss: () => void;
  onSelect: (value: Date) => void;
}
