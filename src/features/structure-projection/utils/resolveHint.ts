import { readOwnProperty } from '@ankhorage/utility/object';

import type {
  StructurePresentationHint,
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createPresentationKey } from './createPresentationKey';

/*** Look up the explicit hint for a position: exact value path first, then its wildcard pattern. */
export function resolveHint(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
): StructurePresentationHint {
  return (
    readOwnProperty<StructurePresentationHint>(
      context.presentation,
      createPresentationKey(position.path),
    ) ??
    readOwnProperty<StructurePresentationHint>(
      context.presentation,
      createPresentationKey(position.pattern),
    ) ??
    {}
  );
}
