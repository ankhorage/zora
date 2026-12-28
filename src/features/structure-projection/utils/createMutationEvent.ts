import type {
  BindingCondition,
  BindingExpression,
  BindingInvocation,
  EventBinding,
} from '@ankhorage/contracts';

import type { StructureProjectionContext } from '../../../types/structure-projection';

import { createLiteral } from './createLiteral';

type MutationSpec =
  | {
      readonly destinationIndex: BindingExpression;
      readonly expectedList: BindingExpression;
      readonly kind: 'move-ordered-list-item';
      readonly path: BindingExpression;
      readonly sourceIndex: BindingExpression;
    }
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

type MutationEvent = EventBinding & {
  readonly target: BindingInvocation;
};

/*** Dispatch one structure mutation to the owner capability; none exists for read projections. */
export function createMutationEvent(
  context: StructureProjectionContext,
  mutation: MutationSpec,
  options: { readonly result?: string; readonly when?: BindingCondition } = {},
): readonly MutationEvent[] {
  const { result, when } = options;
  if (context.mutationCapability === undefined) return [];
  return [
    {
      ...(when === undefined ? {} : { when }),
      target: {
        capability: context.mutationCapability,
        ...(result === undefined ? {} : { result }),
        input: {
          ...context.mutationContext,
          kind: createLiteral(mutation.kind),
          path: mutation.path,
          ...(mutation.kind === 'move-ordered-list-item'
            ? {
                destinationIndex: mutation.destinationIndex,
                expectedList: mutation.expectedList,
                sourceIndex: mutation.sourceIndex,
              }
            : {}),
          ...(mutation.kind === 'set' ? { value: mutation.value } : {}),
          ...(mutation.kind === 'rename-key'
            ? { fromKey: mutation.fromKey, toKey: mutation.toKey }
            : {}),
        },
      },
    },
  ];
}
