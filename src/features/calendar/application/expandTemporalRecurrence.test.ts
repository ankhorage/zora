import { describe, expect, test } from 'bun:test';

import type { TemporalAllDayEvent, TemporalTimedEvent } from '../../../types/temporal';

import { expandTemporalRecurrence } from './expandTemporalRecurrence';

describe('expandTemporalRecurrence', () => {
  test('expands bounded date rules with RDATE, EXDATE and detached replacements', () => {
    const event: TemporalAllDayEvent = {
      id: 'series',
      range: { allDay: true, end: '2026-01-02', start: '2026-01-01' },
      recurrence: {
        dates: ['2026-01-08'],
        excludedDates: ['2026-01-02'],
        rules: [{ count: 3, frequency: 'daily' }],
      },
      recurrenceExceptions: [
        {
          range: { allDay: true, end: '2026-01-05', start: '2026-01-04' },
          recurrenceId: '2026-01-03',
          status: 'replacement',
          title: 'Moved',
        },
      ],
      title: 'Series',
    };

    expect(
      expandTemporalRecurrence(event, { end: '2026-01-10', limit: 10, start: '2026-01-01' }),
    ).toEqual([
      { event, recurrenceId: '2026-01-01' },
      {
        event: {
          ...event,
          range: { allDay: true, end: '2026-01-05', start: '2026-01-04' },
          title: 'Moved',
        },
        recurrenceId: '2026-01-03',
      },
      { event, recurrenceId: '2026-01-08' },
    ]);
  });

  test('retains local wall-clock time through ambiguous and nonexistent Europe/Zurich times', () => {
    const autumn: TemporalTimedEvent = {
      id: 'autumn',
      range: {
        allDay: false,
        duration: 'PT30M',
        start: '2026-10-18T00:30:00Z',
        timeZone: 'Europe/Zurich',
      },
      recurrence: { rules: [{ count: 3, frequency: 'weekly' }] },
      title: 'Autumn',
    };
    const spring: TemporalTimedEvent = {
      id: 'spring',
      range: {
        allDay: false,
        duration: 'PT30M',
        start: '2026-03-22T01:30:00Z',
        timeZone: 'Europe/Zurich',
      },
      recurrence: { rules: [{ count: 2, frequency: 'weekly' }] },
      title: 'Spring',
    };

    expect(
      expandTemporalRecurrence(autumn, {
        end: '2026-11-10T00:00:00Z',
        limit: 10,
        start: '2026-10-01T00:00:00Z',
      }).map(({ recurrenceId }) => recurrenceId),
    ).toEqual(['2026-10-18T00:30:00.000Z', '2026-10-25T00:30:00.000Z', '2026-11-01T01:30:00.000Z']);
    expect(
      expandTemporalRecurrence(spring, {
        end: '2026-04-10T00:00:00Z',
        limit: 10,
        start: '2026-03-01T00:00:00Z',
      }).map(({ recurrenceId }) => recurrenceId),
    ).toEqual(['2026-03-22T01:30:00.000Z', '2026-03-29T01:00:00.000Z']);
  });
});
