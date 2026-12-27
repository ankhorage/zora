import type { BindingExpression } from '@ankhorage/contracts';
import { validateValue } from '@ankhorage/structure';
import type {
  StructureConstrainedStringDescriptor,
  StructureScalarDescriptor,
} from '@ankhorage/structure';

import type {
  StructurePresentationOption,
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
import { createReadOnlyValue } from './utils/createReadOnlyValue';
import { createStateValue } from './utils/createStateValue';
import { resolveEditor } from './utils/resolveEditor';
import { resolveHint } from './utils/resolveHint';

/*** Project a string with owner-declared choices to a Select or RadioGroup, or its read-only label. */
export function projectOptions(
  context: StructureProjectionContext,
  descriptor: StructureConstrainedStringDescriptor | StructureScalarDescriptor,
  declared: readonly StructurePresentationOption[],
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const id = createNodeId(context, position.path);
  const hint = resolveHint(context, position);
  const editable = hint.readOnly !== true && context.mutationCapability !== undefined;
  const editors = resolveEditor(hint, ['radio', 'select'], position);
  const options = declared.filter(
    (option) =>
      validateValue(descriptor, option.value, { resolveReference: context.resolveReference }).ok,
  );
  const controlType = editors.editor === 'radio' ? 'RadioGroup' : 'Select';
  const controlId = `${id}:control`;
  const selected = createEventValue(
    `${controlType === 'Select' ? 'select' : 'radioGroup'}.valueChange`,
    'value',
  );

  const diagnostics: readonly StructureProjectionDiagnostic[] = [
    ...editors.diagnostics,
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
  ];
  const current = createStateValue(context, position.path);

  if (!editable) {
    const shown: BindingExpression = {
      kind: 'lookup',
      source: current,
      cases: options.map(({ label, value }) => ({ key: value, value: createLiteral(label) })),
      // A value without a declared label is shown as stored.
      fallback: current,
    };
    return { ...createReadOnlyValue(id, position, hint, shown), diagnostics };
  }

  return {
    node: createFieldNode(id, position, hint, false, {
      id: controlId,
      type: controlType,
      props: {
        options: options.map(({ label, value }) => ({ label, value })),
        readOnly: false,
        ...(hint.placeholder === undefined || controlType === 'RadioGroup'
          ? {}
          : { placeholder: hint.placeholder }),
      },
    }),
    bindings: createBindingEntry(
      controlId,
      controlType,
      { value: { value: current } },
      {
        valueChange: createMutationEvent(context, {
          kind: 'set',
          path: createPathExpression(position.path),
          value: selected,
        }),
      },
    ),
    diagnostics,
  };
}
