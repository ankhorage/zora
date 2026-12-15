import { expect, test } from 'bun:test';

import { createTimedRange } from './createTimedRange';

test('creates strictly forward Scheduler ranges through the Zurich spring DST transition', () => {
  const range = createTimedRange('2026-03-29', 120, 150, 'Europe/Zurich');

  expect(range).toEqual({
    allDay: false,
    end: '2026-03-29T01:30:00.000Z',
    start: '2026-03-29T01:00:00.000Z',
    timeZone: 'Europe/Zurich',
  });
  expect(Date.parse(range?.end ?? '')).toBeGreaterThan(Date.parse(range?.start ?? ''));
});

test('rejects Scheduler ranges which cannot become strictly forward instants', () => {
  expect(createTimedRange('2026-10-25', 150, 150, 'Europe/Zurich')).toBeUndefined();
});
