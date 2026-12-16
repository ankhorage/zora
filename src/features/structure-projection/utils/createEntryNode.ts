import type {
  StructureProjectionCollected,
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { collectFragments } from './collectFragments';
import { createNodeId } from './createNodeId';
import { createRemoveButton } from './createRemoveButton';

/*** Pair a projected entry with its remove control when its position is editable. */
export function createEntryNode(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  entry: StructureProjectionFragment,
  removable: boolean,
  actions: readonly StructureProjectionFragment[] = [],
): StructureProjectionFragment {
  if (!removable && actions.length === 0) return entry;
  const collected: StructureProjectionCollected = collectFragments([
    entry,
    ...actions,
    ...(removable ? [createRemoveButton(context, position)] : []),
  ]);
  return {
    node: {
      id: createNodeId(context, position.path, 'entry'),
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [...collected.nodes],
    },
    bindings: collected.bindings,
    diagnostics: collected.diagnostics,
  };
}
