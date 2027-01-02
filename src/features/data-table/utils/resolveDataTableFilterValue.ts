/*** Resolves the exact string form of a row value that column filters compare. */
export function resolveDataTableFilterValue(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
    ? String(value)
    : '';
}
