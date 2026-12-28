import { formatDateInTimeZone, formatLocalDate } from '@ankhorage/utility/date';

import type { TemporalEvent, TemporalTimedEvent, TemporalTimeZone } from '../../../types/temporal';

import { resolveCalendarDurationMilliseconds } from './resolveCalendarDurationMilliseconds';

const MINUTES_PER_DAY = 24 * 60;

/*** Maps timed Calendar events to exact TimeGrid minute coordinates within the requested wall-clock window. */
export function createCalendarTimeGridIntervals({
  dates,
  events,
  timeGridHeaderHeight,
  intersectsDate,
  timeZone,
  visibleTimeRange,
}: {
  readonly dates: readonly Date[];
  readonly events: readonly TemporalEvent[];
  readonly timeGridHeaderHeight: number;
  readonly timeZone: TemporalTimeZone | undefined;
  readonly visibleTimeRange: { readonly endMinute: number; readonly startMinute: number };
  readonly intersectsDate: (event: TemporalEvent, date: string) => boolean;
}) {
  const intervals = dates.flatMap((date) =>
    events.flatMap((event) => {
      const dateId = formatLocalDate(date);
      if (!isTemporalTimedEvent(event) || !intersectsDate(event, dateId)) return [];
      const zone = timeZone ?? event.range.timeZone;
      const start = getZonedDateTimeParts(event.range.start, zone);
      const resolvedEnd = resolveTimedEnd(event);
      const end = getZonedDateTimeParts(resolvedEnd, zone);
      const partialMinute = Date.parse(resolvedEnd) % 60_000 > 0 ? 1 : 0;
      const startMinute = start.date === dateId ? start.hour * 60 + start.minute : 0;
      const endMinute =
        end.date === dateId ? end.hour * 60 + end.minute + partialMinute : MINUTES_PER_DAY;
      const visibleStart = Math.max(startMinute, visibleTimeRange.startMinute);
      const visibleEnd = Math.min(endMinute, visibleTimeRange.endMinute);
      if (visibleStart >= visibleEnd) return [];
      return [
        {
          extent: visibleEnd - visibleStart,
          id: `${dateId}:${event.id}`,
          laneId: dateId,
          start: timeGridHeaderHeight + visibleStart - visibleTimeRange.startMinute,
        },
      ];
    }),
  );
  return intervals.sort((left, right) => left.start - right.start || right.extent - left.extent);
}

/*** Narrows a serializable Calendar event to the instant-based timed variant. */
function isTemporalTimedEvent(event: TemporalEvent): event is TemporalTimedEvent {
  return event.range.allDay === false;
}

/*** Resolves the exclusive timed end, including the duration alternative. */
function resolveTimedEnd(event: TemporalTimedEvent): string {
  return (
    event.range.end ??
    new Date(
      Date.parse(event.range.start) + resolveCalendarDurationMilliseconds(event.range.duration),
    ).toISOString()
  );
}

/*** Reads a UTC instant as a local date and wall-clock time in an IANA timezone. */
function getZonedDateTimeParts(
  instant: string,
  timeZone: TemporalTimeZone,
): { date: string; hour: number; minute: number } {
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
