/*** Looks up the entry declared under a scalar row value's exact own key. */
export function resolveDataTableValueEntry<TEntry>(
  value: unknown,
  entries: Readonly<Record<string, TEntry>> | undefined,
): TEntry | undefined {
  if (entries === undefined) return undefined;
  if (typeof value !== 'string' && typeof value !== 'number' && typeof value !== 'boolean') {
    return undefined;
  }

  return Object.getOwnPropertyDescriptor(entries, String(value))?.value as TEntry | undefined;
}
