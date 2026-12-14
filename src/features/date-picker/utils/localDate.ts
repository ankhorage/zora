const LOCAL_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/u;

/*** Parse a calendar date without applying a UTC offset. */
export function parseLocalDate(value: null | string | undefined): Date | undefined {
  if (!value) return undefined;

  const match = LOCAL_DATE_PATTERN.exec(value);
  if (!match) return undefined;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);
  parsed.setFullYear(year);

  return parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
    ? parsed
    : undefined;
}
