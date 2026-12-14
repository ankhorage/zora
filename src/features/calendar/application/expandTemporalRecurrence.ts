import { formatDateInTimeZone, formatLocalDate, parseLocalDate } from '@ankhorage/utility/date';

import type {
  TemporalAllDayEvent,
  TemporalDate,
  TemporalEvent,
  TemporalInstant,
  TemporalRecurrenceRule,
  TemporalTimedEvent,
} from '../../../types/temporal';

export interface TemporalExpandedOccurrence {
  readonly event: TemporalEvent;
  readonly recurrenceId: TemporalDate | TemporalInstant;
}

interface TemporalRecurrenceExpansion {
  readonly end: TemporalDate | TemporalInstant;
  readonly limit: number;
  readonly start: TemporalDate | TemporalInstant;
}

interface LocalDateTime {
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly month: number;
  readonly second: number;
  readonly year: number;
}

const WEEKDAYS = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
] as const;

/*** Expands one temporal series within an explicit bounded range without involving a renderer or provider. */
export function expandTemporalRecurrence(
  event: TemporalEvent,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  if (!event.recurrence) return [];
  const occurrences = isAllDayEvent(event)
    ? expandAllDay(event, expansion)
    : expandTimed(event, expansion);
  return occurrences.slice(0, expansion.limit);
}

/*** Expands date-only recurrence candidates and applies the series exception policy. */
function expandAllDay(
  event: TemporalAllDayEvent,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  const { recurrence } = event;
  if (!recurrence) return [];
  const dates = new Set<TemporalDate>(recurrence.dates ?? []);
  for (const rule of recurrence.rules) {
    for (const date of expandDates(event.range.start, rule, expansion.end as TemporalDate))
      dates.add(date);
  }
  return materializeAllDay(event, [...dates].sort(), expansion);
}

/*** Expands timed recurrence candidates using each occurrence's local wall-clock time in its series timezone. */
function expandTimed(
  event: TemporalTimedEvent,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  const { recurrence } = event;
  if (!recurrence) return [];
  const startParts = readLocalDateTime(event.range.start, event.range.timeZone);
  const dates = new Set<TemporalDate>(
    recurrence.dates?.map((value) => zonedDate(value, event.range.timeZone)) ?? [],
  );
  for (const rule of recurrence.rules) {
    for (const date of expandDates(
      toDate(startParts),
      rule,
      zonedDate(expansion.end as TemporalInstant, event.range.timeZone),
    ))
      dates.add(date);
  }
  return materializeTimed(event, [...dates].sort(), startParts, expansion);
}

/*** Materializes all-day candidates after RDATE, EXDATE and detached-occurrence resolution. */
function materializeAllDay(
  event: TemporalAllDayEvent,
  dates: readonly TemporalDate[],
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  const exceptions = new Map(
    event.recurrenceExceptions?.map((exception) => [exception.recurrenceId, exception]),
  );
  const excluded = new Set(event.recurrence?.excludedDates);
  return dates.flatMap((recurrenceId) => {
    if (
      recurrenceId < expansion.start ||
      recurrenceId >= expansion.end ||
      excluded.has(recurrenceId)
    )
      return [];
    const exception = exceptions.get(recurrenceId);
    if (exception?.status === 'cancelled') return [];
    return [
      {
        event: exception?.range
          ? { ...event, range: exception.range, title: exception.title ?? event.title }
          : event,
        recurrenceId,
      },
    ];
  });
}

/*** Materializes timed candidates with compatible timezone disambiguation and detached-occurrence resolution. */
function materializeTimed(
  event: TemporalTimedEvent,
  dates: readonly TemporalDate[],
  startParts: LocalDateTime,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  const exceptions = new Map(
    event.recurrenceExceptions?.map((exception) => [exception.recurrenceId, exception]),
  );
  const excluded = new Set(event.recurrence?.excludedDates);
  return dates.flatMap((date) => {
    const instant = resolveLocalDateTime(
      { ...startParts, ...readDate(date) },
      event.range.timeZone,
    );
    const recurrenceId = instant.toISOString() as TemporalInstant;
    if (
      recurrenceId < expansion.start ||
      recurrenceId >= expansion.end ||
      excluded.has(recurrenceId)
    )
      return [];
    const exception = exceptions.get(recurrenceId);
    if (exception?.status === 'cancelled') return [];
    return [
      {
        event: exception?.range
          ? { ...event, range: exception.range, title: exception.title ?? event.title }
          : event,
        recurrenceId,
      },
    ];
  });
}

/*** Produces a rule's local calendar dates, stopping at its date boundary or count. */
function expandDates(
  start: TemporalDate,
  rule: TemporalRecurrenceRule<TemporalDate | TemporalInstant>,
  end: TemporalDate,
): readonly TemporalDate[] {
  const interval = rule.interval ?? 1;
  const until = rule.until?.slice(0, 10) as TemporalDate | undefined;
  const candidates: TemporalDate[] = [];
  for (let offset = 0; ; offset += 1) {
    const date = addDays(start, offset);
    if (date > end || (until !== undefined && date > until)) break;
    if (matchesRule(start, date, rule, interval)) candidates.push(date);
    if (rule.count !== undefined && candidates.length >= rule.count) break;
  }
  return candidates;
}

/*** Checks whether a local date belongs to one normalized recurrence rule. */
function matchesRule(
  start: TemporalDate,
  date: TemporalDate,
  rule: TemporalRecurrenceRule<TemporalDate | TemporalInstant>,
  interval: number,
): boolean {
  const startDate = readDate(start);
  const candidate = readDate(date);
  const days = Math.floor(
    (Date.UTC(candidate.year, candidate.month - 1, candidate.day) -
      Date.UTC(startDate.year, startDate.month - 1, startDate.day)) /
      86_400_000,
  );
  if (days < 0) return false;
  if (rule.frequency === 'daily') return days % interval === 0;
  if (rule.frequency === 'weekly') {
    const week = Math.floor(days / 7);
    const weekdays = rule.weekdays ?? [weekdayForDate(startDate)];
    return week % interval === 0 && weekdays.includes(weekdayForDate(candidate));
  }
  const months = (candidate.year - startDate.year) * 12 + candidate.month - startDate.month;
  if (rule.frequency === 'monthly')
    return (
      months >= 0 &&
      months % interval === 0 &&
      (rule.monthDays ?? [startDate.day]).includes(candidate.day)
    );
  return (
    candidate.year >= startDate.year &&
    (candidate.year - startDate.year) % interval === 0 &&
    (rule.months ?? [startDate.month]).includes(candidate.month) &&
    (rule.monthDays ?? [startDate.day]).includes(candidate.day)
  );
}

/*** Resolves one calendar date's weekday without leaking Date's numeric representation. */
function weekdayForDate(
  date: Pick<LocalDateTime, 'day' | 'month' | 'year'>,
): (typeof WEEKDAYS)[number] {
  return WEEKDAYS[new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay()] ?? 'sunday';
}

/*** Reads a zoned instant's local date and time fields without using the machine timezone. */
function readLocalDateTime(instant: TemporalInstant, timeZone: string): LocalDateTime {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
    month: '2-digit',
    second: '2-digit',
    timeZone,
    year: 'numeric',
  });
  const values = Object.fromEntries(
    formatter
      .formatToParts(new Date(instant))
      .filter(({ type }) => type !== 'literal')
      .map(({ type, value }) => [type, Number(value)]),
  );
  return {
    day: values.day ?? 0,
    hour: values.hour ?? 0,
    minute: values.minute ?? 0,
    month: values.month ?? 0,
    second: values.second ?? 0,
    year: values.year ?? 0,
  };
}

/*** Resolves a local wall-clock value compatibly: earlier ambiguous instant, or the first instant after a gap. */
function resolveLocalDateTime(parts: LocalDateTime, timeZone: string): Date {
  const localMs = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  const candidates = Array.from(
    { length: 113 },
    (_, index) => localMs - (index - 56) * 15 * 60_000,
  ).filter((value) =>
    equalLocal(
      readLocalDateTime(new Date(value).toISOString() as TemporalInstant, timeZone),
      parts,
    ),
  );
  if (candidates.length > 0) return new Date(Math.min(...candidates));
  return resolveLocalDateTime(readUtcDateTime(localMs + 60_000), timeZone);
}

/*** Compares two local date-time values. */
function equalLocal(left: LocalDateTime, right: LocalDateTime): boolean {
  return (
    left.year === right.year &&
    left.month === right.month &&
    left.day === right.day &&
    left.hour === right.hour &&
    left.minute === right.minute &&
    left.second === right.second
  );
}

/*** Reads a date-only identifier into numeric calendar fields. */
function readDate(value: TemporalDate): Pick<LocalDateTime, 'day' | 'month' | 'year'> {
  const [year = 0, month = 0, day = 0] = value.split('-').map(Number);
  return { day, month, year };
}

/*** Narrows a temporal event to the timezone-free all-day branch. */
function isAllDayEvent(event: TemporalEvent): event is TemporalAllDayEvent {
  return event.range.allDay;
}

/*** Reads a UTC calendar value as numeric local-date-time-shaped fields for gap-forward resolution. */
function readUtcDateTime(value: number): LocalDateTime {
  const date = new Date(value);
  return {
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
    month: date.getUTCMonth() + 1,
    second: date.getUTCSeconds(),
    year: date.getUTCFullYear(),
  };
}

/*** Creates a date-only identifier from local calendar fields. */
function toDate(parts: Pick<LocalDateTime, 'day' | 'month' | 'year'>): TemporalDate {
  return formatLocalDate(
    parseLocalDate(
      `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`,
    ) ?? new Date(),
  ) as TemporalDate;
}

/*** Adds a whole number of days to a date-only identifier. */
function addDays(value: TemporalDate, count: number): TemporalDate {
  const { year, month, day } = readDate(value);
  return formatLocalDate(new Date(year, month - 1, day + count)) as TemporalDate;
}

/*** Reads an instant's calendar date in an IANA timezone. */
function zonedDate(value: TemporalInstant, timeZone: string): TemporalDate {
  return formatDateInTimeZone(new Date(value), timeZone) as TemporalDate;
}
