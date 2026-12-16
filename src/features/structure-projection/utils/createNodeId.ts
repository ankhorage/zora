import type { StructureProjectionContext } from '../../../types/structure-projection';

/*** Derive a stable node id from the root id, the value path and an optional role suffix. */
export function createNodeId(
  context: StructureProjectionContext,
  path: readonly string[],
  role?: string,
): string {
  const base = `${context.idPrefix}${path.map((segment) => `/${encodeURIComponent(segment)}`).join('')}`;
  return role === undefined ? base : `${base}:${role}`;
}
