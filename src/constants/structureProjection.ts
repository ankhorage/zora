import type { StructureProjectionLabels } from '../types/structure-projection';

/** Runtime state root for UI-only drafts, such as a key typed before it is added to a collection. */
export const STRUCTURE_PROJECTION_DRAFT_ROOT = 'structureProjection';

export const STRUCTURE_PROJECTION_DEFAULT_LABELS: StructureProjectionLabels = {
  add: 'Add',
  apply: 'Apply',
  empty: 'Empty',
  moveDown: 'Move down',
  moveUp: 'Move up',
  newKey: 'New key',
  notSet: 'Not set',
  remove: 'Remove',
  rename: 'Rename',
};
