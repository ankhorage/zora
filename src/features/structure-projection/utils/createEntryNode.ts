import type {
  StructureProjectionCollected,
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { collectFragments } from './collectFragments';
import { createNodeId } from './createNodeId';
import { createRemoveButton } from './createRemoveButton';
import { resolveHint } from './resolveHint';

/*** Pair a projected entry with its remove control when its position is editable. */
export function createEntryNode(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  entry: StructureProjectionFragment,
  removable: boolean,
  actions: readonly StructureProjectionFragment[] = [],
): StructureProjectionFragment {
  const hint = resolveHint(context, position);
  if (!removable && actions.length === 0 && hint.variant !== 'property-value') return entry;
  const collected: StructureProjectionCollected = collectFragments([
    entry,
    ...actions,
    ...(removable ? [createRemoveButton(context, position)] : []),
  ]);
  return {
    node: {
      id: createNodeId(context, position.path, 'entry'),
      type: 'View',
      props:
        hint.variant === 'property-value'
          ? { align: { md: 'flex-start' }, direction: { base: 'column', md: 'row' }, gap: 's' }
          : { direction: 'column', gap: 's' },
      children:
        hint.variant === 'property-value'
          ? [
              {
                id: createNodeId(context, position.path, 'entry-label'),
                type: 'Text',
                props: { text: hint.label ?? position.label, variant: 'label' },
              },
              {
                id: createNodeId(context, position.path, 'entry-value'),
                type: 'View',
                props: { flex: 1, gap: 's' },
                children: [...collected.nodes],
              },
            ]
          : [...collected.nodes],
    },
    bindings: collected.bindings,
    diagnostics: collected.diagnostics,
  };
}
