import { expect, test } from 'bun:test';

import { formatDataTableDateTime } from './formatDataTableDateTime';

const options = { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Zurich' } as const;

/*** Formats the expectation with the platform so assertions do not depend on its ICU punctuation. */
function expected(instant: string): string {
  return new Date(instant).toLocaleString('de-CH', options);
}

test('converts instants into the requested time zone, including daylight saving time', () => {
  const winter = formatDataTableDateTime('2026-12-24T01:00:00.000Z', 'de-CH', options);
  const summer = formatDataTableDateTime('2026-07-24T01:00:00.000Z', 'de-CH', options);

  expect(winter).toBe(expected('2026-12-24T01:00:00.000Z'));
  expect(winter).toContain('02:00');
  expect(summer).toContain('03:00');
});

test('accepts offset strings, epoch milliseconds and dates as the same instant', () => {
  const instant = '2026-12-24T01:00:00.000Z';
  for (const value of ['2026-12-24T02:00+01:00', Date.parse(instant), new Date(instant)]) {
    expect(formatDataTableDateTime(value, 'de-CH', options)).toBe(expected(instant));
  }
});

test('shows the placeholder for missing and invalid values', () => {
  const values = [null, undefined, '', 'soon 1', '2026-12-24', '2026-12-24T01:00:00', Number.NaN];
  for (const value of [...values, '2026-13-24T01:00:00Z', new Date('invalid'), true, {}]) {
    expect(formatDataTableDateTime(value, 'de-CH', options)).toBe('—');
  }
});

test('does not throw for an invalid time zone or locale', () => {
  const value = '2026-12-24T01:00:00.000Z';

  expect(formatDataTableDateTime(value, 'de-CH', { ...options, timeZone: 'Mars/Base' })).toBe('—');
  expect(formatDataTableDateTime(value, 'not a locale', options)).toBe('—');
});
