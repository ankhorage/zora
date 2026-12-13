import { parseIso8601Duration, toIso8601DurationMilliseconds } from '@ankhorage/utility/date';

const DEFAULT_DURATION_MILLISECONDS = 60 * 60_000;

/*** Resolves Calendar's default one-hour duration with Utility's ISO-8601 precision. */
export function resolveCalendarDurationMilliseconds(duration: string | undefined): number {
  const parsed = parseIso8601Duration(duration ?? 'PT60M');
  return parsed === null
    ? DEFAULT_DURATION_MILLISECONDS
    : (toIso8601DurationMilliseconds(parsed) ?? DEFAULT_DURATION_MILLISECONDS);
}
