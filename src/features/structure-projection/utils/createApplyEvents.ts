import type { BindingCondition, BindingExpression, EventBinding } from '@ankhorage/contracts';

import type { StructureProjectionContext } from '../../../types/structure-projection';

import { createLiteral } from './createLiteral';
import { createMutationEvent } from './createMutationEvent';
import { createPathExpression } from './createPathExpression';
import { createStateValue } from './createStateValue';

interface ApplyEventsInput {
  readonly draftPath: readonly string[];
  readonly draftText: BindingExpression;
  readonly path: readonly string[];
  readonly submittedPath: readonly string[];
  readonly parse: (value: BindingExpression) => BindingExpression;
}

/***
 * Submit one draft to the owner. The submitted text is captured in a result slot first, so that an
 * acknowledgement settles only that submission: a draft that still holds the submitted text is
 * deleted, while newer input is kept and moved onto the current owner value. A rejected write changes
 * nothing.
 */
export function createApplyEvents(
  context: StructureProjectionContext,
  { draftPath, draftText, parse, path, submittedPath }: ApplyEventsInput,
): readonly EventBinding[] {
  const slot = draftPath.join('/');
  const submitted = createStateResult(`${slot}/submitted`);
  const accepted = createStateResult(`${slot}/accepted`);
  const written = parse(submitted);
  return createMutationEvent(
    context,
    { kind: 'set', path: createPathExpression(path), value: written },
    // Untyped or unparsable text must never reach the owner as a value-less set.
    { result: slot, when: { operator: 'exists', source: written } },
  ).flatMap((write) => {
    // The Runtime fills a result slot only when the capability succeeds.
    const acknowledged: BindingCondition = {
      operator: 'exists',
      source: { capability: write.target.capability, result: slot },
    };
    const current = createStateValue(context, path);
    // Read unfiltered: publishing the write already moved the owner value past the draft's base.
    const stored: BindingExpression = {
      kind: 'state',
      path: createLiteral([...draftPath, 'text']),
    };
    /*** Text that differs from the accepted text only when newer input exists. */
    const compose = (text: BindingExpression): BindingExpression => ({
      kind: 'string',
      parts: [accepted, current, text],
    });
    const completionEvents: readonly EventBinding[] = [
      createSnapshot(submittedPath, draftText, `${slot}/submitted`, {
        operator: 'exists',
        source: draftText,
      }),
      write,
      createSnapshot(submittedPath, submitted, `${slot}/accepted`, acknowledged),
      {
        when: { operator: 'eq', source: stored, value: accepted },
        target: { capability: 'state.delete', input: { path: createLiteral(draftPath) } },
      },
      {
        when: {
          operator: 'neq',
          source: compose({ kind: 'fallback', value: stored, fallback: accepted }),
          value: compose(accepted),
        },
        target: {
          capability: 'state.set',
          input: { path: createLiteral([...draftPath, 'base']), value: current },
        },
      },
    ];
    return completionEvents;
  });
}

/*** Read the value that a `state.set` step stored in its result slot. */
function createStateResult(result: string): BindingExpression {
  return { capability: 'state.set', result, path: 'value' };
}

/*** Capture one value for the rest of this event dispatch. */
function createSnapshot(
  path: readonly string[],
  value: BindingExpression,
  result: string,
  when: BindingCondition,
): EventBinding {
  return {
    when,
    target: { capability: 'state.set', result, input: { path: createLiteral(path), value } },
  };
}
