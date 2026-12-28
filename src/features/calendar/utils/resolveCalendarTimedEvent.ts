import { formatDateInTimeZone } from '@ankhorage/utility/date';

import type { TemporalEvent, TemporalTimedEvent, TemporalTimeZone } from '../../../types/temporal';

import { resolveCalendarDurationMilliseconds } from '../application/resolveCalendarDurationMilliseconds';

type CalendarZonedDateTimeParts = Readonly<{
  date: string;
  hour: number;
  minute: number;
}>;

/*** Resolves Calendar's timed-event wall-clock bounds without changing its Temporal duration. */
export function resolveCalendarTimedEvent(
  event: TemporalEvent,
  timeZone: TemporalTimeZone | undefined,
):
  | Readonly<{
      end: CalendarZonedDateTimeParts;
      endsWithinMinute: boolean;
      lastDate: string;
      start: CalendarZonedDateTimeParts;
    }>
  | undefined {
  if (!isTemporalTimedEvent(event)) return undefined;
  const zone = timeZone ?? event.range.timeZone;
  const endInstant = resolveTimedEnd(event);
  return {
    end: getZonedDateTimeParts(endInstant, zone),
    endsWithinMinute: Date.parse(endInstant) % 60_000 > 0,
    lastDate: getZonedDateTimeParts(new Date(Date.parse(endInstant) - 1).toISOString(), zone).date,
    start: getZonedDateTimeParts(event.range.start, zone),
  };
}

/*** Resolves the exclusive timed end, including Calendar's duration alternative. */
function resolveTimedEnd(event: TemporalTimedEvent): string {
  return (
    event.range.end ??
    new Date(
      Date.parse(event.range.start) + resolveCalendarDurationMilliseconds(event.range.duration),
    ).toISOString()
  );
}

/*** Narrows a serializable Calendar event to the instant-based timed variant. */
function isTemporalTimedEvent(event: TemporalEvent): event is TemporalTimedEvent {
  return event.range.allDay === false;
}

/*** Reads a UTC instant as a local date and wall-clock time in an IANA timezone. */
function getZonedDateTimeParts(
  instant: string,
  timeZone: TemporalTimeZone,
): CalendarZonedDateTimeParts {
  const parts = new Intl.DateTimeFormat('en-CA', {
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
    timeZone,
  }).formatToParts(new Date(instant));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    date: formatDateInTimeZone(new Date(instant), timeZone),
    hour: Number(values.hour),
    minute: Number(values.minute),
  };
}
