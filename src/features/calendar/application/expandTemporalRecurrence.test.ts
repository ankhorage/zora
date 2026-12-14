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
      {
        event: {
          ...event,
          range: { allDay: true, end: '2026-01-09', start: '2026-01-08' },
        },
        recurrenceId: '2026-01-08',
      },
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

  test('materializes exact timed RDATE instants, elapsed ends, instant exclusions and timed UNTIL', () => {
    const event: TemporalTimedEvent = {
      id: 'timed-series',
      range: {
        allDay: false,
        end: '2026-01-01T10:00:00Z',
        start: '2026-01-01T09:00:00Z',
        timeZone: 'UTC',
      },
      recurrence: {
        dates: ['2026-01-03T10:15:00.000Z'],
        excludedDates: ['2026-01-02T09:00:00Z'],
        rules: [{ frequency: 'daily', until: '2026-01-02T09:00:00.000Z' }],
      },
      title: 'Timed series',
    };

    expect(
      expandTemporalRecurrence(event, {
        end: '2026-01-04T00:00:00Z',
        limit: 4,
        start: '2026-01-01T00:00:00Z',
      }),
    ).toEqual([
      {
        event: {
          ...event,
          range: {
            allDay: false,
            end: '2026-01-01T10:00:00.000Z',
            start: '2026-01-01T09:00:00.000Z',
            timeZone: 'UTC',
          },
        },
        recurrenceId: '2026-01-01T09:00:00.000Z',
      },
      {
        event: {
          ...event,
          range: {
            allDay: false,
            end: '2026-01-03T11:15:00.000Z',
            start: '2026-01-03T10:15:00.000Z',
            timeZone: 'UTC',
          },
        },
        recurrenceId: '2026-01-03T10:15:00.000Z',
      },
    ]);
  });

  test('normalizes timed detached recurrence identities and respects frequency-specific rule filters', () => {
    const event: TemporalTimedEvent = {
      id: 'filtered-series',
      range: {
        allDay: false,
        duration: 'PT30M',
        start: '2026-01-01T09:00:00Z',
        timeZone: 'UTC',
      },
      recurrence: {
        rules: [{ frequency: 'weekly', interval: 2, weekdays: ['monday', 'thursday'] }],
      },
      recurrenceExceptions: [{ recurrenceId: '2026-01-01T09:00:00Z', status: 'cancelled' }],
      title: 'Filtered series',
    };

    expect(
      expandTemporalRecurrence(event, {
        end: '2026-01-31T00:00:00Z',
        limit: 3,
        start: '2026-01-01T00:00:00Z',
      }).map(({ recurrenceId }) => recurrenceId),
    ).toEqual(['2026-01-05T09:00:00.000Z', '2026-01-15T09:00:00.000Z', '2026-01-19T09:00:00.000Z']);
  });
});
