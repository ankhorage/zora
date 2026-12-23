import { STRUCTURE_PROJECTION_DRAFT_ROOT } from '../../../constants/structureProjection';
import type {
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

/*** Runtime state path of one role-specific draft for a complete value position. */
export function createDraftPath(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  role: 'new-key' | 'rename-key' | 'submitted' | 'value',
): readonly string[] {
  return [
    STRUCTURE_PROJECTION_DRAFT_ROOT,
    context.idPrefix,
    role,
    encodeURIComponent(JSON.stringify(position.path)),
  ];
}
