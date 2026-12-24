import { formatDateTime } from '@ankhorage/utility/date';

/** Date, time and explicit UTC designator or offset: the string forms that identify one instant. */
const INSTANT_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})$/u;

/***
 * Formats a stored instant for a DataTable cell. Missing values, values that do not identify an instant,
 * and locales or time zones rejected by the platform resolve to the missing-value placeholder.
 */
export function formatDataTableDateTime(
  value: unknown,
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions,
): string {
  if (!isInstantValue(value)) return '—';

  try {
    return formatDateTime(value, { fallback: '—', invalid: 'fallback', locale, options });
  } catch (error) {
    if (error instanceof RangeError) return '—';
    throw error;
  }
}

/*** Rejects offset-less and free-form strings that the platform would interpret ambiguously. */
function isInstantValue(value: unknown): value is Date | number | string {
  if (value instanceof Date || typeof value === 'number') return true;
  return typeof value === 'string' && INSTANT_PATTERN.test(value);
}
