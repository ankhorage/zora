import { validateValue } from '@ankhorage/structure';
import type {
  StructureDescriptor,
  StructureValue,
  StructureValueResult,
} from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';

import type {
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { resolveHint } from './resolveHint';

/***
 * The value an add control writes: the owner-declared initial value of the position when present,
 * otherwise the structural one. An owner value the descriptor rejects fails closed.
 */
export function createAddValue(
  context: StructureProjectionContext,
  structure: StructureDescriptor,
  position: StructureProjectionPosition,
  createStructural: () => StructureValueResult,
  identity: Readonly<Record<string, StructureValue>> = {},
): StructureValueResult {
  const declared = resolveHint(context, position).initialValue;
  if (declared === undefined) return createStructural();

  const value = isRecord(declared) ? { ...declared, ...identity } : declared;
  const validation = validateValue(structure, value, {
    resolveReference: context.resolveReference,
  });
  if (validation.ok) return { ok: true, value };
  const diagnostic = validation.diagnostics[0] ?? {
    code: 'invalid-value',
    message: 'The declared initial value does not match the structure.',
    path: position.path,
  };
  return { ok: false, diagnostic };
}
