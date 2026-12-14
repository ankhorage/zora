import { describe, expect, test } from 'bun:test';

import type { TemporalEvent } from '../../../types/temporal';

import { createCalendarAgenda } from './createCalendarAgenda';

const MAY = new Date(2026, 4, 15);

function timed(
  id: string,
  start: string,
  end: string,
  timeZone = 'UTC',
  title = id,
): TemporalEvent {
  return { id, title, range: { allDay: false, start, end, timeZone } } as TemporalEvent;
}

function allDay(id: string, start: string, end: string, title = id): TemporalEvent {
  return { id, title, range: { allDay: true, start, end } } as TemporalEvent;
}

function agenda(events: readonly TemporalEvent[], timeZone?: string) {
  return createCalendarAgenda({ displayedDate: MAY, events, locale: 'en-US', timeZone });
}

describe('createCalendarAgenda', () => {
  test('lists only non-empty days of the displayed month in chronological order', () => {
    const days = agenda([
      timed('late', '2026-05-20T10:00:00Z', '2026-05-20T11:00:00Z'),
      timed('early', '2026-05-03T10:00:00Z', '2026-05-03T11:00:00Z'),
      timed('june', '2026-06-01T10:00:00Z', '2026-06-01T11:00:00Z'),
    ]);

    expect(days.map((day) => day.id)).toEqual(['2026-05-03', '2026-05-20']);
    expect(
      createCalendarAgenda({
        displayedDate: MAY,
        events: [],
        locale: 'en-US',
        timeZone: undefined,
      }),
    ).toEqual([]);
  });

  test('orders all-day events first, then timed events by start instant regardless of input order', () => {
    const [day] = agenda([
      timed('c', '2026-05-10T15:00:00Z', '2026-05-10T16:00:00Z'),
      timed('a', '2026-05-10T08:00:00Z', '2026-05-10T09:00:00Z'),
      allDay('holiday', '2026-05-10', '2026-05-11'),
      timed('b', '2026-05-10T12:00:00Z', '2026-05-10T13:00:00Z'),
    ]);

    expect(day?.items.map((item) => item.id)).toEqual(['holiday', 'a', 'b', 'c']);
    expect(day?.items[0]?.timeLabel).toBeUndefined();
    expect(day?.items[1]?.timeLabel).toBe('8:00 AM');
  });

  test('breaks ties by title then id', () => {
    const [day] = agenda([
      timed('2', '2026-05-10T08:00:00Z', '2026-05-10T09:00:00Z', 'UTC', 'Same'),
      timed('1', '2026-05-10T08:00:00Z', '2026-05-10T09:00:00Z', 'UTC', 'Same'),
      timed('0', '2026-05-10T08:00:00Z', '2026-05-10T09:00:00Z', 'UTC', 'Alpha'),
    ]);

    expect(day?.items.map((item) => item.id)).toEqual(['0', '1', '2']);
  });

  test('places multi-day all-day events on every covered date with an exclusive end', () => {
    const days = agenda([allDay('trip', '2026-05-30', '2026-06-02')]);

    expect(days.map((day) => day.id)).toEqual(['2026-05-30', '2026-05-31']);
    expect(agenda([allDay('one', '2026-05-12', '2026-05-13')]).map((day) => day.id)).toEqual([
      '2026-05-12',
    ]);
  });

  test('resolves all-day durations when no end is given', () => {
    const event = {
      id: 'd',
      title: 'd',
      range: { allDay: true, duration: 'P3D', start: '2026-05-04' },
    } as TemporalEvent;

    expect(agenda([event]).map((day) => day.id)).toEqual([
      '2026-05-04',
      '2026-05-05',
      '2026-05-06',
    ]);
  });

  test('shows the start time only on the first day of a multi-day timed event, listing continuations first', () => {
    const days = agenda([
      timed('overnight', '2026-05-10T22:00:00Z', '2026-05-11T02:00:00Z'),
      timed('morning', '2026-05-11T01:00:00Z', '2026-05-11T01:30:00Z'),
    ]);

    expect(days.map((day) => day.id)).toEqual(['2026-05-10', '2026-05-11']);
    expect(days[0]?.items[0]?.timeLabel).toBe('10:00 PM');
    expect(days[1]?.items.map((item) => [item.id, item.timeLabel])).toEqual([
      ['overnight', undefined],
      ['morning', '1:00 AM'],
    ]);
  });

  test('treats the timed end instant as exclusive', () => {
    const days = agenda([timed('midnight', '2026-05-10T22:00:00Z', '2026-05-11T00:00:00Z')]);

    expect(days.map((day) => day.id)).toEqual(['2026-05-10']);
  });

  test('uses the Calendar timezone to assign dates and format times', () => {
    const event = timed('x', '2026-05-10T23:30:00Z', '2026-05-11T00:30:00Z', 'UTC');

    const zurich = agenda([event], 'Europe/Zurich');
    expect(zurich.map((day) => day.id)).toEqual(['2026-05-11']);
    expect(zurich[0]?.items[0]?.timeLabel).toBe('1:30 AM');

    const losAngeles = agenda([event], 'America/Los_Angeles');
    expect(losAngeles.map((day) => day.id)).toEqual(['2026-05-10']);
    expect(losAngeles[0]?.items[0]?.timeLabel).toBe('4:30 PM');
  });

  test('falls back to the event timezone and keeps all-day dates timezone-free', () => {
    const tokyo = timed('t', '2026-05-10T20:00:00Z', '2026-05-10T21:00:00Z', 'Asia/Tokyo');
    const holiday = allDay('h', '2026-05-10', '2026-05-11');

    const days = agenda([tokyo, holiday]);
    expect(days.map((day) => day.id)).toEqual(['2026-05-10', '2026-05-11']);
    expect(days[0]?.items.map((item) => item.id)).toEqual(['h']);
    expect(days[1]?.items[0]?.timeLabel).toBe('5:00 AM');
    expect(agenda([holiday], 'Pacific/Kiritimati').map((day) => day.id)).toEqual(['2026-05-10']);
  });

  test('supports timed events defined by duration', () => {
    const event = {
      id: 'dur',
      title: 'dur',
      range: { allDay: false, duration: 'PT2H', start: '2026-05-10T23:00:00Z', timeZone: 'UTC' },
    } as TemporalEvent;

    expect(agenda([event]).map((day) => day.id)).toEqual(['2026-05-10', '2026-05-11']);
  });

  test('preserves second-precision durations while keeping their end exclusive', () => {
    const event = {
      id: 'seconds',
      title: 'seconds',
      range: {
        allDay: false,
        duration: 'PT30S',
        start: '2026-05-10T23:59:30Z',
        timeZone: 'UTC',
      },
    } as TemporalEvent;

    expect(agenda([event]).map((day) => day.id)).toEqual(['2026-05-10']);
  });
});
