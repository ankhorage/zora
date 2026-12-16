import type { StructureDescriptor, StructureReferenceResolver } from '@ankhorage/structure';

import type { StructureProjectionDiagnostic } from '../../../types/structure-projection';

export type DereferencedDescriptor =
  | {
      readonly descriptor: Exclude<StructureDescriptor, { readonly kind: 'ref' }>;
      readonly ok: true;
    }
  | { readonly diagnostic: StructureProjectionDiagnostic; readonly ok: false };

/*** Follow a reference chain to its first concrete descriptor, failing closed on unknown owners and cycles. */
export function dereferenceDescriptor(
  structure: StructureDescriptor,
  resolveReference: StructureReferenceResolver | undefined,
  path: readonly string[],
  followed: ReadonlySet<string> = new Set(),
): DereferencedDescriptor {
  if (structure.kind !== 'ref') return { ok: true, descriptor: structure };

  const key = `${structure.packageName ?? ''}#${structure.id}`;
  const next = followed.has(key) ? undefined : resolveReference?.(structure);
  if (next === undefined) {
    return {
      ok: false,
      diagnostic: {
        code: followed.has(key) ? 'cyclic-reference' : 'unresolved-reference',
        message: `Reference "${key}" cannot be resolved for projection.`,
        path,
        severity: 'error',
      },
    };
  }
  return dereferenceDescriptor(next, resolveReference, path, new Set([...followed, key]));
}
