import { validateValue } from '@ankhorage/structure';
import type {
  StructureDescriptor,
  StructureUnionDescriptor,
  StructureValue,
} from '@ankhorage/structure';
import { isDeepEqual } from '@ankhorage/utility/object';

import type {
  StructurePresentationOption,
  StructureProjectChild,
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
 * Project the active member of an open union read-only and, when editable, add a selector over the
 * owner-declared complete values the union accepts. Without one, only the read-only member remains.
 */
export function projectUnionReplacement(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  active: StructureDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const { options: declared = [], ...hint } = resolveHint(context, position);
  const options = declared.filter(
    (option) =>
      validateValue(descriptor, option.value, { resolveReference: context.resolveReference }).ok,
  );
  const editable = context.mutationCapability !== undefined && options.length > 0;
  // The choices belong to the union, not to the member shown at the same position.
  const current = project(
    {
      ...context,
      mutationCapability: undefined,
      presentation: {
        ...context.presentation,
        [createPresentationKey(position.path)]: {
          ...hint,
          editor: hint.editor === 'radio' || hint.editor === 'select' ? undefined : hint.editor,
        },
      },
    },
    active,
    value,
    position,
  );
  const diagnostics: readonly StructureProjectionDiagnostic[] = [
    ...current.diagnostics,
    ...(options.length === declared.length
      ? []
      : [
          {
            code: 'incompatible-presentation' as const,
            message: 'Options the structure rejects are not offered.',
            path: position.path,
            severity: 'warning' as const,
          },
        ]),
    ...(editable || context.mutationCapability === undefined
      ? []
      : [
          {
            code: 'unsupported-editing' as const,
            message: 'A union without a discriminator is displayed read-only.',
            path: position.path,
            severity: 'warning' as const,
          },
        ]),
  ];
  if (!editable) return { ...current, diagnostics };

  const selector = createReplacementSelector(context, options, value, position);
  return {
    node: {
      id: createNodeId(context, position.path, 'choice'),
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [selector.node, current.node],
    },
    bindings: { ...selector.bindings, ...current.bindings },
    diagnostics,
  };
}

/*** Offer the values under opaque keys, because controls select strings and values may be objects. */
function createReplacementSelector(
  context: StructureProjectionContext,
  options: readonly StructurePresentationOption[],
  value: StructureValue,
  position: StructureProjectionPosition,
): Pick<StructureProjectionFragment, 'bindings' | 'node'> {
  const hint = resolveHint(context, position);
  const controlType = hint.editor === 'radio' ? 'RadioGroup' : 'Select';
  const id = createNodeId(context, position.path, 'replacement');
  const controlId = `${id}:control`;
  // An empty key keeps the control controlled when the current value is not one of the choices.
  const selected = options.findIndex((option) => isDeepEqual(option.value, value));
  return {
    node: createFieldNode(id, position, hint, false, {
      id: controlId,
      type: controlType,
      props: {
        options: options.map(({ label }, index) => ({ label, value: String(index) })),
        ...(hint.placeholder === undefined || controlType === 'RadioGroup'
          ? {}
          : { placeholder: hint.placeholder }),
      },
    }),
    bindings: createBindingEntry(
      controlId,
      controlType,
      { value: { value: createLiteral(selected === -1 ? '' : String(selected)) } },
      {
        valueChange: createMutationEvent(context, {
          kind: 'set',
          path: createPathExpression(position.path),
          value: {
            kind: 'lookup',
            source: createEventValue(
              `${controlType === 'Select' ? 'select' : 'radioGroup'}.valueChange`,
              'value',
            ),
            cases: options.map((option, index) => ({
              key: String(index),
              value: createLiteral(option.value),
            })),
            // An unknown key keeps the current owner value.
            fallback: createStateValue(context, position.path),
          },
        }),
      },
    ),
  };
}
