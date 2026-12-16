import type {
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { resolveHint } from './resolveHint';

/*** A position is editable when an owner mutation capability exists and no hint marks it read-only. */
export function isEditable(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
): boolean {
  return (
    context.mutationCapability !== undefined && resolveHint(context, position).readOnly !== true
  );
}
