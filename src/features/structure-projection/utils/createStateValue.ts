import type { BindingExpression } from '@ankhorage/contracts';

import type { StructureProjectionContext } from '../../../types/structure-projection';

import { createLiteral } from './createLiteral';

/*** Read the owner value at one structure path through the Runtime state binding. */
export function createStateValue(
  context: StructureProjectionContext,
  path: readonly string[],
): BindingExpression {
  return { kind: 'state', path: createLiteral([...context.statePath, ...path]) };
}
