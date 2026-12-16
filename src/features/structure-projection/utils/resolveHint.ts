import { readOwnProperty } from '@ankhorage/utility/object';

import type {
  StructurePresentationHint,
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

/*** Look up the explicit hint for a position: exact value path first, then its wildcard pattern. */
export function resolveHint(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
): StructurePresentationHint {
  const toKey = (path: readonly string[]) =>
    path.map((segment) => (segment === '*' ? segment : encodeURIComponent(segment))).join('/');
  return (
    readOwnProperty<StructurePresentationHint>(context.presentation, toKey(position.path)) ??
    readOwnProperty<StructurePresentationHint>(context.presentation, toKey(position.pattern)) ??
    {}
  );
}
