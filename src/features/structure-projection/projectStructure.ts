import { validateValue } from '@ankhorage/structure';

import { STRUCTURE_PROJECTION_DEFAULT_LABELS } from '../../constants/structureProjection';
import type {
  StructureProjectionContext,
  StructureProjectionDiagnostic,
  StructureProjectionInput,
  StructureProjectionResult,
} from '../../types/structure-projection';

import { projectNode } from './projectNode';

/***
 * Project one canonical structure descriptor and its current owner value to a serializable UiNode tree
 * with its component data bindings, for the existing Runtime renderer.
 *
 * Read projections have no events. Edit projections dispatch `set` and `unset` structure mutations to
 * the owner capability, which authorizes and applies them with Structure; the UI never stores data.
 * Collections, optional fields and union variants project from the current value, so the owner
 * re-projects after each change while node ids stay derived from the value path.
 */
export function projectStructure(input: StructureProjectionInput): StructureProjectionResult {
  if (input.mode === 'edit' && input.mutationCapability === undefined) {
    return {
      ok: false,
      diagnostics: [
        {
          code: 'missing-mutation-capability',
          message: 'Edit projection requires the owner mutation capability.',
          path: [],
          severity: 'error',
        },
      ],
    };
  }

  const validation = validateValue(input.structure, input.value, {
    resolveReference: input.resolveReference,
  });
  if (!validation.ok) {
    return {
      ok: false,
      diagnostics: validation.diagnostics.map((diagnostic) => ({
        ...diagnostic,
        severity: 'error' as const,
      })),
    };
  }

  const context: StructureProjectionContext = {
    idPrefix: input.idPrefix,
    labels: { ...STRUCTURE_PROJECTION_DEFAULT_LABELS, ...input.labels },
    mode: input.mode,
    mutationCapability: input.mode === 'edit' ? input.mutationCapability : undefined,
    mutationContext: input.mode === 'edit' ? input.mutationContext : undefined,
    presentation: input.presentation ?? {},
    resolveReference: input.resolveReference,
    statePath: input.statePath ?? [],
  };
  const fragment = projectNode(context, input.structure, input.value, {
    framed: false,
    label: input.idPrefix,
    path: [],
    pattern: [],
  });
  const errors: readonly StructureProjectionDiagnostic[] = fragment.diagnostics.filter(
    (diagnostic) => diagnostic.severity === 'error',
  );
  return errors.length > 0
    ? { ok: false, diagnostics: fragment.diagnostics }
    : {
        ok: true,
        node: fragment.node,
        bindings: fragment.bindings,
        diagnostics: fragment.diagnostics,
      };
}
