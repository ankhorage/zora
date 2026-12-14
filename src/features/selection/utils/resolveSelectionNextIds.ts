import { arraysEqual, dedupeBy } from '@ankhorage/utility/array';

import type { SelectionMode } from '../../../types/selection';

/*** Normalize selected ids to stable unique membership within the configured selection mode. */
export function normalizeIds(
  ids: readonly string[] | undefined,
  mode: SelectionMode,
): readonly string[] {
  const uniqueIds = dedupeBy(ids ?? [], (id) => id);
  return mode === 'single' ? uniqueIds.slice(0, 1) : uniqueIds;
}

/*** Compare ordered selection ids without allocating replacement arrays. */
export function areIdsEqual(a: readonly string[], b: readonly string[]): boolean {
  return arraysEqual(a, b);
}

/*** Produce the canonical empty selection. */
export function clearIds(): readonly string[] {
  return [];
}

/*** Ensure one id is selected while preserving multi-selection membership. */
export function selectId({
  mode,
  ids,
  id,
}: {
  id: string;
  ids: readonly string[];
  mode: SelectionMode;
}): readonly string[] {
  if (mode === 'single') return [id];
  if (ids.includes(id)) return ids;
  return [...ids, id];
}
