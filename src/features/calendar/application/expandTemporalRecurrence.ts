import { formatDateInTimeZone, formatLocalDate, parseLocalDate } from '@ankhorage/utility/date';

import type {
  TemporalAllDayEvent,
  TemporalAllDayRange,
  TemporalDate,
  TemporalEvent,
  TemporalInstant,
  TemporalRecurrenceRule,
  TemporalTimedEvent,
  TemporalTimedRange,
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
  readonly millisecond: number;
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
const TIME_ZONE_OFFSET_SAMPLE_HOURS = [-36, -24, -12, 0, 12, 24, 36] as const;
const MAX_RULE_DATE_STEPS = 10_000;

/*** Expands one temporal series within an explicit bounded range without involving a renderer or provider. */
export function expandTemporalRecurrence(
  event: TemporalEvent,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  if (!event.recurrence || expansion.limit <= 0) return [];
  return isAllDayEvent(event) ? expandAllDay(event, expansion) : expandTimed(event, expansion);
}

/*** Expands date-only candidates before applying their shared exception policy. */
function expandAllDay(
  event: TemporalAllDayEvent,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  const { recurrence } = event;
  if (!recurrence) return [];
  const candidates = [
    ...(recurrence.dates ?? []).map((recurrenceId) => createAllDayCandidate(event, recurrenceId)),
    ...recurrence.rules.flatMap((rule) =>
      expandDates(
        event.range.start,
        rule,
        expansion.start as TemporalDate,
        expansion.end as TemporalDate,
      ).map((recurrenceId) => createAllDayCandidate(event, recurrenceId)),
    ),
  ];
  return materializeOccurrences(event, candidates, expansion, (value) => value);
}

/*** Expands timed candidates from local rule dates and exact timed RDATE instants. */
function expandTimed(
  event: TemporalTimedEvent,
  expansion: TemporalRecurrenceExpansion,
): readonly TemporalExpandedOccurrence[] {
  const { recurrence } = event;
  if (!recurrence) return [];
  const startParts = readLocalDateTime(event.range.start, event.range.timeZone);
  const ruleCandidates = recurrence.rules.flatMap((rule) =>
    expandDates(
      toDate(startParts),
      rule,
      zonedDate(expansion.start as TemporalInstant, event.range.timeZone),
      zonedDate(expansion.end as TemporalInstant, event.range.timeZone),
    ).flatMap((date) => {
      const recurrenceId = resolveLocalDateTime(
        { ...startParts, ...readDate(date) },
        event.range.timeZone,
      );
      return rule.until !== undefined && recurrenceId > normalizeInstant(rule.until)
        ? []
        : [createTimedCandidate(event, recurrenceId)];
    }),
  );
  const rdateCandidates = (recurrence.dates ?? []).map((value) =>
    createTimedCandidate(event, normalizeInstant(value)),
  );
  return materializeOccurrences(
    event,
    [...rdateCandidates, ...ruleCandidates],
    expansion,
    normalizeInstant,
  );
}

/*** Creates a fully materialized all-day occurrence from its recurrence identity. */
function createAllDayCandidate(
  event: TemporalAllDayEvent,
  recurrenceId: TemporalDate,
): TemporalExpandedOccurrence {
  return {
    event: { ...event, range: materializeAllDayRange(event.range, recurrenceId) },
    recurrenceId,
  };
}

/*** Creates a fully materialized timed occurrence from its exact recurrence identity. */
function createTimedCandidate(
  event: TemporalTimedEvent,
  recurrenceId: TemporalInstant,
): TemporalExpandedOccurrence {
  return {
    event: { ...event, range: materializeTimedRange(event.range, recurrenceId) },
    recurrenceId,
  };
}

/*** Applies exclusions, detached occurrences, range bounds and the requested output bound to materialized candidates. */
function materializeOccurrences(
  event: TemporalEvent,
  candidates: readonly TemporalExpandedOccurrence[],
  expansion: TemporalRecurrenceExpansion,
  normalizeRecurrenceId: (value: TemporalDate | TemporalInstant) => string,
): readonly TemporalExpandedOccurrence[] {
  const exceptions = new Map(
    event.recurrenceExceptions?.map((exception) => [
      normalizeRecurrenceId(exception.recurrenceId),
      exception,
    ]),
  );
  const excluded = new Set(
    event.recurrence?.excludedDates?.map((value) => normalizeRecurrenceId(value)),
  );
  const start = normalizeRecurrenceId(expansion.start);
  const end = normalizeRecurrenceId(expansion.end);
  const occurrences = new Map<string, TemporalExpandedOccurrence>();
  for (const candidate of candidates) {
    const recurrenceId = normalizeRecurrenceId(candidate.recurrenceId);
    if (recurrenceId < start || recurrenceId >= end || excluded.has(recurrenceId)) continue;
    const exception = exceptions.get(recurrenceId);
    if (exception?.status === 'cancelled') continue;
    occurrences.set(recurrenceId, {
      event: materializeException(event, candidate.event, exception),
      recurrenceId: candidate.recurrenceId,
    });
  }
  return [...occurrences.values()]
    .sort((left, right) =>
      normalizeRecurrenceId(left.recurrenceId).localeCompare(
        normalizeRecurrenceId(right.recurrenceId),
      ),
    )
    .slice(0, expansion.limit);
}

/*** Applies a matching detached range only when its all-day shape matches its occurrence. */
function materializeException(
  series: TemporalEvent,
  candidate: TemporalEvent,
  exception: undefined | { readonly range?: TemporalEvent['range']; readonly title?: string },
): TemporalEvent {
  if (!exception?.range)
    return exception?.title === undefined ? candidate : { ...candidate, title: exception.title };
  if (isAllDayEvent(candidate) && exception.range.allDay)
    return { ...candidate, range: exception.range, title: exception.title ?? series.title };
  if (!isAllDayEvent(candidate) && !exception.range.allDay)
    return { ...candidate, range: exception.range, title: exception.title ?? series.title };
  return candidate;
}

/*** Materializes an all-day occurrence while retaining the original exclusive range length or duration. */
function materializeAllDayRange(
  range: TemporalAllDayRange,
  start: TemporalDate,
): TemporalAllDayRange {
  if ('duration' in range) return { ...range, start };
  return { ...range, end: addDays(start, daysBetween(range.start, range.end)), start };
}

/*** Materializes a timed occurrence while retaining the original elapsed range length or duration. */
function materializeTimedRange(
  range: TemporalTimedRange,
  start: TemporalInstant,
): TemporalTimedRange {
  if ('duration' in range) return { ...range, start };
  return {
    ...range,
    end: new Date(
      new Date(start).getTime() + new Date(range.end).getTime() - new Date(range.start).getTime(),
    ).toISOString() as TemporalInstant,
    start,
  };
}

/*** Produces requested-window rule dates while counting earlier occurrences and bounding date steps. */
function expandDates(
  start: TemporalDate,
  rule: TemporalRecurrenceRule<TemporalDate | TemporalInstant>,
  rangeStart: TemporalDate,
  end: TemporalDate,
): readonly TemporalDate[] {
  const interval = rule.interval ?? 1;
  const until =
    typeof rule.until === 'string' && rule.until.length === 10
      ? (rule.until as TemporalDate)
      : undefined;
  const candidates: TemporalDate[] = [];
  let occurrenceCount = 0;
  for (let offset = 0; offset < MAX_RULE_DATE_STEPS; offset += 1) {
    const date = addDays(start, offset);
    if (date > end || (until !== undefined && date > until)) break;
    if (!matchesRule(start, date, rule, interval)) continue;
    occurrenceCount += 1;
    if (date >= rangeStart) candidates.push(date);
    if (rule.count !== undefined && occurrenceCount >= rule.count) break;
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
  const days = daysBetween(start, date);
  if (days < 0) return false;
  if (rule.frequency === 'daily') return days % interval === 0;
  if (rule.frequency === 'weekly')
    return (
      Math.floor(days / 7) % interval === 0 &&
      (rule.weekdays ?? [weekdayForDate(startDate)]).includes(weekdayForDate(candidate))
    );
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
    millisecond: new Date(instant).getUTCMilliseconds(),
    month: values.month ?? 0,
    second: values.second ?? 0,
    year: values.year ?? 0,
  };
}

/*** Resolves a wall-clock value with bounded timezone samples, choosing the earlier ambiguity or first time after a gap. */
function resolveLocalDateTime(parts: LocalDateTime, timeZone: string): TemporalInstant {
  const localMs = localDateTimeMilliseconds(parts);
  const candidates = TIME_ZONE_OFFSET_SAMPLE_HOURS.map(
    (hours) => localMs - timeZoneOffset(localMs + hours * 3_600_000, timeZone),
  ).map((instant) => ({
    instant,
    local: readLocalDateTime(new Date(instant).toISOString() as TemporalInstant, timeZone),
  }));
  const exact = candidates.filter(({ local }) => equalLocal(local, parts));
  if (exact.length > 0)
    return new Date(
      Math.min(...exact.map(({ instant }) => instant)),
    ).toISOString() as TemporalInstant;
  return resolveGapLocalDateTime(localMs, candidates, timeZone);
}

/*** Finds the first valid instant after a local timezone gap within the sampled offset bounds. */
function resolveGapLocalDateTime(
  localMs: number,
  candidates: readonly { readonly instant: number; readonly local: LocalDateTime }[],
  timeZone: string,
): TemporalInstant {
  const [lower] = candidates
    .filter(({ local }) => localDateTimeMilliseconds(local) < localMs)
    .sort((left, right) => right.instant - left.instant);
  const [upper] = candidates
    .filter(({ local }) => localDateTimeMilliseconds(local) > localMs)
    .sort((left, right) => left.instant - right.instant);
  if (!lower || !upper) return new Date(localMs).toISOString() as TemporalInstant;
  let left = Math.min(lower.instant, upper.instant);
  let right = Math.max(lower.instant, upper.instant);
  while (right - left > 1_000) {
    const middle = Math.floor((left + right) / 2_000) * 1_000;
    if (
      localDateTimeMilliseconds(
        readLocalDateTime(new Date(middle).toISOString() as TemporalInstant, timeZone),
      ) < localMs
    )
      left = middle;
    else right = middle;
  }
  return new Date(right).toISOString() as TemporalInstant;
}

/*** Reads the timezone offset at one instant without relying on the host timezone. */
function timeZoneOffset(instant: number, timeZone: string): number {
  return (
    localDateTimeMilliseconds(
      readLocalDateTime(new Date(instant).toISOString() as TemporalInstant, timeZone),
    ) - instant
  );
}

/*** Converts local calendar fields into a comparable timezone-free millisecond value. */
function localDateTimeMilliseconds(parts: LocalDateTime): number {
  return Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    parts.millisecond,
  );
}

/*** Compares two local date-time values. */
function equalLocal(left: LocalDateTime, right: LocalDateTime): boolean {
  return (
    left.year === right.year &&
    left.month === right.month &&
    left.day === right.day &&
    left.hour === right.hour &&
    left.minute === right.minute &&
    left.millisecond === right.millisecond &&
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

/*** Measures the whole-day distance between two calendar dates. */
function daysBetween(start: TemporalDate, end: TemporalDate): number {
  const left = readDate(start);
  const right = readDate(end);
  return Math.round(
    (Date.UTC(right.year, right.month - 1, right.day) -
      Date.UTC(left.year, left.month - 1, left.day)) /
      86_400_000,
  );
}

/*** Reads an instant's calendar date in an IANA timezone. */
function zonedDate(value: TemporalInstant, timeZone: string): TemporalDate {
  return formatDateInTimeZone(new Date(value), timeZone) as TemporalDate;
}

/*** Canonicalizes a timed recurrence identity so equivalent instants compare identically. */
function normalizeInstant(value: TemporalDate | TemporalInstant): TemporalInstant {
  return new Date(value).toISOString() as TemporalInstant;
}
