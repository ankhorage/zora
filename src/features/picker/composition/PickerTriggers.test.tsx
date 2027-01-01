import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface CapturedTrigger {
  readonly accessibilityLabel: string;
  readonly displayLabel: string | undefined;
  readonly props: { readonly invalid?: boolean; readonly placeholder?: string };
}

const triggers: CapturedTrigger[] = [];

await mock.module('../../form/select/composition/SelectFieldTrigger', () => ({
  SelectFieldTrigger: (props: CapturedTrigger) => {
    triggers.push(props);
    return null;
  },
}));

const { DatePickerTrigger } = await import('../../date-picker/composition/DatePickerTrigger');
const { TimePickerTrigger } = await import('../../time-picker/composition/TimePickerTrigger');

test('renders date and time triggers as selection fields with placeholder and error state', () => {
  renderToStaticMarkup(
    <>
      <DatePickerTrigger error="Required" onPress={() => undefined} />
      <TimePickerTrigger value="09:30" onPress={() => undefined} />
    </>,
  );

  expect(triggers.map(({ displayLabel }) => displayLabel)).toEqual([undefined, '09:30']);
  expect(triggers.map(({ accessibilityLabel }) => accessibilityLabel)).toEqual([
    'Choose date',
    '09:30',
  ]);
  expect(triggers.map(({ props }) => props.invalid)).toEqual([true, false]);
});
