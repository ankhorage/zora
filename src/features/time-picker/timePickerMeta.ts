import { createTemporalPickerMeta } from '../registry/createTemporalPickerMeta';

export const timePickerMeta = createTemporalPickerMeta({
  description: 'Captures a local HH:mm time through the shared BottomSheet picker host.',
  eventDescription: 'Emitted when an HH:mm time value is selected.',
  eventType: 'timePicker.valueChange',
  maximumLabel: 'Maximum time',
  maximumProp: 'maxTime',
  minimumLabel: 'Minimum time',
  minimumProp: 'minTime',
  name: 'TimePicker',
  pickerLabel: 'Time picker',
  placeholder: 'Choose time',
  step: { default: 30, label: 'Step in minutes', prop: 'stepMinutes' },
});
