import type { BindingCondition, BindingExpression, EventBinding } from '@ankhorage/contracts';

import type { StructureProjectionContext } from '../../../types/structure-projection';

import { createLiteral } from './createLiteral';

type MutationSpec =
  | {
      readonly fromKey: BindingExpression;
      readonly kind: 'rename-key';
      readonly path: BindingExpression;
      readonly toKey: BindingExpression;
    }
  | {
      readonly kind: 'set';
      readonly path: BindingExpression;
      readonly value: BindingExpression;
    }
  | { readonly kind: 'unset'; readonly path: BindingExpression };

/*** Dispatch one structure mutation to the owner capability; none exists for read projections. */
export function createMutationEvent(
  context: StructureProjectionContext,
  mutation: MutationSpec,
  when?: BindingCondition,
): readonly EventBinding[] {
  if (context.mutationCapability === undefined) return [];
  return [
    {
      ...(when === undefined ? {} : { when }),
      target: {
        capability: context.mutationCapability,
        input: {
          kind: createLiteral(mutation.kind),
          path: mutation.path,
          ...(mutation.kind === 'set' ? { value: mutation.value } : {}),
          ...(mutation.kind === 'rename-key'
            ? { fromKey: mutation.fromKey, toKey: mutation.toKey }
            : {}),
        },
      },
    },
  ];
}
