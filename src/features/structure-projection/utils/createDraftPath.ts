import { STRUCTURE_PROJECTION_DRAFT_ROOT } from '../../../constants/structureProjection';
import type {
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

/*** Runtime state path of one role-specific key draft for a complete collection position. */
export function createDraftPath(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  role: 'new-key' | 'rename-key',
): readonly string[] {
  return [
    STRUCTURE_PROJECTION_DRAFT_ROOT,
    context.idPrefix,
    role,
    encodeURIComponent(JSON.stringify(position.path)),
  ];
}
