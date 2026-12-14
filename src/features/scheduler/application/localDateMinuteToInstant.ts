import type { TemporalDate, TemporalInstant, TemporalTimeZone } from '../../../types/temporal';

const DAY_MILLISECONDS = 24 * 60 * 60_000;

/*** Converts a Scheduler wall-clock date and minute into the compatible UTC instant for its IANA timezone. */
export function localDateMinuteToInstant(
  date: TemporalDate,
  minute: number,
  timeZone: TemporalTimeZone,
): TemporalInstant {
  const target = resolveLocalTimestamp(date, minute);
  const offsets = [target - DAY_MILLISECONDS, target, target + DAY_MILLISECONDS].map(
    (instant) => resolveZonedTimestamp(instant, timeZone) - instant,
  );
  const matchingInstants = [...new Set(offsets)]
    .map((offset) => target - offset)
    .filter((instant) => resolveZonedTimestamp(instant, timeZone) === target)
    .sort((left, right) => left - right);
  const instant = matchingInstants[0] ?? target - (offsets.at(0) ?? 0);
  return new Date(instant).toISOString() as TemporalInstant;
}

/*** Converts a serializable local Scheduler date and minute into its UTC wall-clock timestamp. */
function resolveLocalTimestamp(date: TemporalDate, minute: number): number {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1, Math.floor(minute / 60), minute % 60);
}

/*** Reads the wall-clock timestamp represented by an instant in the requested IANA timezone. */
function resolveZonedTimestamp(instant: number, timeZone: TemporalTimeZone): number {
  const values = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      calendar: 'iso8601',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
      minute: '2-digit',
      month: '2-digit',
      numberingSystem: 'latn',
      timeZone,
      year: 'numeric',
    })
      .formatToParts(new Date(instant))
      .map((part) => [part.type, part.value]),
  );
  return Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
  );
}
