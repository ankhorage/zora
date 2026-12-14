import { createTemporalPickerMeta } from '../registry/createTemporalPickerMeta';

export const datePickerMeta = createTemporalPickerMeta({
  description: 'Captures a local calendar date through the shared BottomSheet picker host.',
  eventDescription: 'Emitted when a local calendar date is selected.',
  eventType: 'datePicker.valueChange',
  maximumLabel: 'Maximum date',
  maximumProp: 'maxDate',
  minimumLabel: 'Minimum date',
  minimumProp: 'minDate',
  name: 'DatePicker',
  pickerLabel: 'Date picker',
  placeholder: 'Choose date',
});
