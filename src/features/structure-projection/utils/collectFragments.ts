import type {
  StructureProjectionCollected,
  StructureProjectionFragment,
} from '../../../types/structure-projection';

/*** Merge sibling fragments into ordered nodes with their bindings and diagnostics. */
export function collectFragments(
  fragments: readonly StructureProjectionFragment[],
): StructureProjectionCollected {
  return {
    bindings: Object.fromEntries(
      fragments.flatMap((fragment) => Object.entries(fragment.bindings)),
    ),
    diagnostics: fragments.flatMap((fragment) => fragment.diagnostics),
    nodes: fragments.map((fragment) => fragment.node),
  };
}
