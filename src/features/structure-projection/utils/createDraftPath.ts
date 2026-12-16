import { STRUCTURE_PROJECTION_DRAFT_ROOT } from '../../../constants/structureProjection';
import type {
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

/*** Runtime state path of the new-key draft for one collection position. */
export function createDraftPath(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
): readonly string[] {
  return [STRUCTURE_PROJECTION_DRAFT_ROOT, context.idPrefix, ...position.path];
}
