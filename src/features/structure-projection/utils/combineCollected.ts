import type { StructureProjectionCollected } from '../../../types/structure-projection';

/*** Concatenate collected sibling groups in order. */
export function combineCollected(
  groups: readonly StructureProjectionCollected[],
): StructureProjectionCollected {
  return {
    bindings: Object.fromEntries(groups.flatMap((group) => Object.entries(group.bindings))),
    diagnostics: groups.flatMap((group) => group.diagnostics),
    nodes: groups.flatMap((group) => group.nodes),
  };
}
