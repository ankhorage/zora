import { expect, test } from 'bun:test';

import { localDateMinuteToInstant } from './localDateMinuteToInstant';

test('resolves local Scheduler minutes across date boundaries and DST changes', () => {
  expect(localDateMinuteToInstant('2026-03-29', 90, 'Europe/Zurich')).toBe(
    '2026-03-29T00:30:00.000Z',
  );
  expect(localDateMinuteToInstant('2026-03-29', 150, 'Europe/Zurich')).toBe(
    '2026-03-29T01:30:00.000Z',
  );
  expect(localDateMinuteToInstant('2026-10-25', 150, 'Europe/Zurich')).toBe(
    '2026-10-25T00:30:00.000Z',
  );
  expect(localDateMinuteToInstant('2026-03-29', 24 * 60 + 30, 'Europe/Zurich')).toBe(
    '2026-03-29T22:30:00.000Z',
  );
});
