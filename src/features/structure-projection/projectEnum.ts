import type { BindingExpression } from '@ankhorage/contracts';
import type { StructureEnumDescriptor } from '@ankhorage/structure';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { createBindingEntry } from './utils/createBindingEntry';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createLiteral } from './utils/createLiteral';
import { createLiteralOption } from './utils/createLiteralOption';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createReadOnlyValue } from './utils/createReadOnlyValue';
import { createStateValue } from './utils/createStateValue';
import { resolveEditor } from './utils/resolveEditor';
import { resolveHint } from './utils/resolveHint';

/*** Project an enum to a Select or RadioGroup of its declared literals, or to its read-only value. */
export function projectEnum(
  context: StructureProjectionContext,
  descriptor: StructureEnumDescriptor,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const id = createNodeId(context, position.path);
  const hint = resolveHint(context, position);
  const options = descriptor.values.map(createLiteralOption);
  const editable = hint.readOnly !== true && context.mutationCapability !== undefined;
  const editors = resolveEditor(hint, ['radio', 'select'], position);

  if (new Set(options.map((option) => option.value)).size !== options.length) {
    return {
      node: { id, type: 'Text', props: { text: position.label } },
      bindings: {},
      diagnostics: [
        {
          code: 'unsupported-structure',
          message:
            'Enum literals that share one text form (for example 1 and "1") cannot be projected.',
          path: position.path,
          severity: 'error',
        },
      ],
    };
  }

  const controlType = editors.editor === 'radio' ? 'RadioGroup' : 'Select';
  const controlId = `${id}:control`;
  const state = createStateValue(context, position.path);
  const selected = createEventValue(
    `${controlType === 'Select' ? 'select' : 'radioGroup'}.valueChange`,
    'value',
  );
  const onlyStrings = descriptor.values.every((value) => typeof value === 'string');
  const written: BindingExpression = onlyStrings
    ? selected
    : {
        kind: 'lookup',
        source: selected,
        cases: descriptor.values.map((value) => ({
          key: String(value),
          value: createLiteral(value),
        })),
        // An unknown option keeps the current owner value.
        fallback: state,
      };
  const read: BindingExpression = onlyStrings
    ? state
    : {
        kind: 'lookup',
        source: state,
        cases: descriptor.values.map((value) => ({
          key: value,
          value: createLiteral(String(value)),
        })),
        fallback: createLiteral(''),
      };

  if (!editable) {
    return {
      ...createReadOnlyValue(id, position, hint, read),
      diagnostics: editors.diagnostics,
    };
  }

  return {
    node: createFieldNode(id, position, hint, false, {
      id: controlId,
      type: controlType,
      props: {
        options,
        readOnly: false,
        ...(hint.placeholder === undefined || controlType === 'RadioGroup'
          ? {}
          : { placeholder: hint.placeholder }),
      },
    }),
    bindings: createBindingEntry(
      controlId,
      controlType,
      { value: { value: read } },
      {
        valueChange: createMutationEvent(context, {
          kind: 'set',
          path: createPathExpression(position.path),
          value: written,
        }),
      },
    ),
    diagnostics: editors.diagnostics,
  };
}
