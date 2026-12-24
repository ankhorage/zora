import { validateValue } from '@ankhorage/structure';
import type { StructureUnionDescriptor, StructureValue } from '@ankhorage/structure';
import { isDeepEqual } from '@ankhorage/utility/object';

import type {
  StructurePresentationChoice,
  StructureProjectionContext,
  StructureProjectionDiagnostic,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { createBindingEntry } from './utils/createBindingEntry';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createPresentationKey } from './utils/createPresentationKey';
import { createStateValue } from './utils/createStateValue';
import { resolveHint } from './utils/resolveHint';

/***
 * Add a Select over the owner-declared forms of an open union above the current value. A selection is
 * one Structure `set` of the whole union value, so the owner acknowledges or rejects it like any
 * other write and nothing but the owner value records the active form.
 */
export function projectUnionChoices(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  projectMember: (memberContext: StructureProjectionContext) => StructureProjectionFragment,
): StructureProjectionFragment {
  const { choices: declared = [], ...hint } = resolveHint(context, position);
  /*** The union variants one value satisfies; empty when the union rejects it. */
  const matchVariants = (candidate: StructureValue): readonly number[] =>
    descriptor.variants.flatMap((variant, index) =>
      validateValue(variant, candidate, { resolveReference: context.resolveReference }).ok
        ? [index]
        : [],
    );
  const choices = declared.filter((choice) => matchVariants(choice.initialValue).length > 0);
  const active = resolveActiveChoice(
    choices.filter((choice) =>
      isDeepEqual(matchVariants(choice.initialValue), matchVariants(value)),
    ),
    value,
  );
  const member = projectMember({
    ...context,
    presentation: {
      ...context.presentation,
      [createPresentationKey(position.path)]:
        active === undefined
          ? hint
          : { ...hint, description: undefined, label: active.label, ...active.presentation },
    },
  });
  const diagnostics: readonly StructureProjectionDiagnostic[] =
    choices.length === declared.length
      ? member.diagnostics
      : [
          ...member.diagnostics,
          {
            code: 'incompatible-presentation',
            message: 'Choices whose initial value the structure rejects are not offered.',
            path: position.path,
            severity: 'warning',
          },
        ];
  if (choices.length === 0) return { ...member, diagnostics };

  const selector = createChoiceSelector(context, choices, active, position);
  return {
    node: {
      id: createNodeId(context, position.path, 'choice'),
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [selector.node, member.node],
    },
    bindings: { ...selector.bindings, ...member.bindings },
    diagnostics,
  };
}

/*** The one choice that describes the current value; several equally good ones select nothing. */
function resolveActiveChoice(
  candidates: readonly StructurePresentationChoice[],
  value: StructureValue,
): StructurePresentationChoice | undefined {
  const listing = candidates.filter((choice) =>
    choice.presentation?.options?.some((option) => isDeepEqual(option.value, value)),
  );
  const matching =
    listing.length > 0
      ? listing
      : candidates.filter((choice) => choice.presentation?.options === undefined);
  return matching.length === 1 ? matching[0] : undefined;
}

/*** Offer the choices under opaque keys, because controls select strings and values may be objects. */
function createChoiceSelector(
  context: StructureProjectionContext,
  choices: readonly StructurePresentationChoice[],
  active: StructurePresentationChoice | undefined,
  position: StructureProjectionPosition,
): Pick<StructureProjectionFragment, 'bindings' | 'node'> {
  const hint = resolveHint(context, position);
  const id = createNodeId(context, position.path, 'variant');
  const controlId = `${id}:control`;
  // An empty key keeps the control controlled when no choice describes the current value.
  const activeKey = active === undefined ? '' : String(choices.indexOf(active));
  const selected = createEventValue('select.valueChange', 'value');
  return {
    node: createFieldNode(id, position, hint, false, {
      id: controlId,
      type: 'Select',
      props: { options: choices.map(({ label }, index) => ({ label, value: String(index) })) },
    }),
    bindings: createBindingEntry(
      controlId,
      'Select',
      { value: { value: createLiteral(activeKey) } },
      {
        valueChange: createMutationEvent(
          context,
          {
            kind: 'set',
            path: createPathExpression(position.path),
            value: {
              kind: 'lookup',
              source: selected,
              cases: choices.map((choice, index) => ({
                key: String(index),
                value: createLiteral(choice.initialValue),
              })),
              // An unknown key keeps the current owner value.
              fallback: createStateValue(context, position.path),
            },
          },
          // Selecting the active choice again must not replace the current value.
          { when: { operator: 'neq', source: selected, value: createLiteral(activeKey) } },
        ),
      },
    ),
  };
}
