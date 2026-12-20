import type { CalendarVisibleTimeRange } from '../../../types/calendar';

const MINUTES_PER_DAY = 24 * 60;

/** Numeric Calendar world bounds for a valid day or week visible time range. */
export interface ResolvedCalendarVisibleTimeRange {
  readonly endMinute: number;
  readonly startMinute: number;
}

/** Resolves the configured day/week window and retains the established full-day default. */
export function resolveCalendarVisibleTimeRange(
  range: CalendarVisibleTimeRange | undefined,
): ResolvedCalendarVisibleTimeRange {
  const startMinute = parseTime(range?.start, false);
  const endMinute = parseTime(range?.end, true);
  return startMinute === undefined || endMinute === undefined || startMinute >= endMinute
    ? { endMinute: MINUTES_PER_DAY, startMinute: 0 }
    : { endMinute, startMinute };
}

/** Parses an HH:mm wall-clock endpoint, permitting 24:00 only as the exclusive end. */
function parseTime(value: string | undefined, allowEndOfDay: boolean): number | undefined {
  const match = /^(\d{2}):(\d{2})$/u.exec(value ?? '');
  if (!match) return undefined;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (minute > 59 || hour > 23 + Number(allowEndOfDay) || (hour === 24 && minute !== 0))
    return undefined;
  return hour * 60 + minute;
}
