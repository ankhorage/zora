/*** Narrow selected ids back to the typed values a choice group knows about, keeping id order. */
export function resolveSelectionValues<TValue extends string>(
  ids: readonly string[],
  candidates: readonly TValue[],
): TValue[] {
  return ids.flatMap((id) => {
    const match = candidates.find((candidate) => candidate === id);
    return match === undefined ? [] : [match];
  });
}
