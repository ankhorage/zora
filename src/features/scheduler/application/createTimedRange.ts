import type { TemporalDate, TemporalTimedRange, TemporalTimeZone } from '../../../types/temporal';

import { localDateMinuteToInstant } from './localDateMinuteToInstant';

/*** Creates a valid, forward timed range from Scheduler wall-clock proposal coordinates. */
export function createTimedRange(
  date: TemporalDate,
  startMinute: number,
  endMinute: number,
  timeZone: TemporalTimeZone,
): TemporalTimedRange | undefined {
  try {
    const start = localDateMinuteToInstant(date, startMinute, timeZone);
    const end = localDateMinuteToInstant(date, endMinute, timeZone);
    return isForwardTimedRange(start, end) ? { allDay: false, end, start, timeZone } : undefined;
  } catch {
    return undefined;
  }
}

/*** Confirms that converted instants are both valid and strictly ordered. */
function isForwardTimedRange(start: string, end: string): boolean {
  const startTime = Date.parse(start);
  const endTime = Date.parse(end);
  return Number.isFinite(startTime) && Number.isFinite(endTime) && startTime < endTime;
}
