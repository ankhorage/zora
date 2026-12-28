import { formatLocalDate } from '@ankhorage/utility/date';

import type { TemporalEvent, TemporalTimeZone } from '../../../types/temporal';

import { resolveCalendarTimedEvent } from '../utils/resolveCalendarTimedEvent';

const MINUTES_PER_DAY = 24 * 60;

/*** Maps timed Calendar events to exact TimeGrid minute coordinates within the requested wall-clock window. */
export function createCalendarTimeGridIntervals({
  dates,
  events,
  timeGridHeaderHeight,
  intersectsDate,
  minimumEventExtent,
  timeZone,
  visibleTimeRange,
}: {
  readonly dates: readonly Date[];
  readonly events: readonly TemporalEvent[];
  readonly timeGridHeaderHeight: number;
  readonly timeZone: TemporalTimeZone | undefined;
  readonly visibleTimeRange: { readonly endMinute: number; readonly startMinute: number };
  readonly intersectsDate: (event: TemporalEvent, date: string) => boolean;
  /** Visual grid extent that keeps short events readable without changing their Temporal range. */
  readonly minimumEventExtent: number;
}) {
  const intervals = dates.flatMap((date) =>
    events.flatMap((event) => {
      const dateId = formatLocalDate(date);
      const timedEvent = resolveCalendarTimedEvent(event, timeZone);
      if (!timedEvent || !intersectsDate(event, dateId)) return [];
      const { end, endsWithinMinute, start } = timedEvent;
      const startMinute = start.date === dateId ? start.hour * 60 + start.minute : 0;
      const endMinute =
        end.date === dateId
          ? end.hour * 60 + end.minute + Number(endsWithinMinute)
          : MINUTES_PER_DAY;
      const visibleStart = Math.max(startMinute, visibleTimeRange.startMinute);
      const visibleEnd = Math.min(endMinute, visibleTimeRange.endMinute);
      if (visibleStart >= visibleEnd) return [];
      return [
        {
          extent: Math.max(minimumEventExtent, visibleEnd - visibleStart),
          id: `${dateId}:${event.id}`,
          laneId: dateId,
          start: timeGridHeaderHeight + visibleStart - visibleTimeRange.startMinute,
        },
      ];
    }),
  );
  return intervals.sort((left, right) => left.start - right.start || right.extent - left.extent);
}
