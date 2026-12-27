import { isHexColor } from '@ankhorage/color-theory';
import type { BindingExpression, EventBinding, UiNode } from '@ankhorage/contracts';
import type {
  StructureConstrainedStringDescriptor,
  StructureScalarDescriptor,
  StructureValue,
} from '@ankhorage/structure';

import type {
  StructurePresentationHint,
  StructureProjectionContext,
  StructureProjectionDiagnostic,
  StructureProjectionFragment,
  StructureProjectionPosition,
  StructureScalarControl,
} from '../../types/structure-projection';

import { projectDraftScalar } from './projectDraftScalar';
import { projectOptions } from './projectOptions';
import { createBindingEntry } from './utils/createBindingEntry';
import { createColorControl } from './utils/createColorControl';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createReadOnlyValue } from './utils/createReadOnlyValue';
import { createStateValue } from './utils/createStateValue';
import { createTextFragment } from './utils/createTextFragment';
import { resolveEditor } from './utils/resolveEditor';
import { resolveHint } from './utils/resolveHint';

type StructureStringDescriptor = StructureConstrainedStringDescriptor | StructureScalarDescriptor;

const PASSWORD_MASK = '••••••••';

/*** Project a scalar or constrained string to one bound Field control or read-only value. */
export function projectScalar(
  context: StructureProjectionContext,
  descriptor: StructureStringDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const id = createNodeId(context, position.path);
  const hint = resolveHint(context, position);
  if (descriptor.kind === 'scalar' && descriptor.type === 'null') {
    return createTextFragment(id, `${hint.label ?? position.label}: null`, { emphasis: 'muted' });
  }

  const editable = hint.readOnly !== true && context.mutationCapability !== undefined;
  const textual = descriptor.kind === 'constrained-string' || descriptor.type === 'string';
  if (textual && hint.options !== undefined) {
    return projectOptions(context, descriptor, hint.options, position);
  }
  const editors = resolveEditor(
    hint,
    textual ? ['color', 'date', 'multiline', 'password'] : [],
    position,
  );
  // The picker has no read-only contract and shows only #RRGGBB, so other cases stay readable text.
  const unpickable =
    editors.editor === 'color' && !(typeof value === 'string' && isHexColor(value));
  const editor =
    editors.editor === 'color' && (unpickable || !editable) ? undefined : editors.editor;
  const controlId = editor === 'date' ? id : `${id}:control`;
  const control =
    editor === 'color'
      ? createColorControl(context, controlId, position)
      : createControl(controlId, descriptor, editor, hint.placeholder, editable);
  const diagnostics = [
    ...editors.diagnostics,
    ...(unpickable ? [createNotHexDiagnostic(position)] : []),
    ...resolveUnusedHints(descriptor, hint, editor, position),
  ];
  if (!editable && control.type === 'TextInput') {
    // A password stays masked: the owner value never reaches the node.
    const shown =
      editor === 'password'
        ? PASSWORD_MASK
        : control.read(createStateValue(context, position.path));
    return { ...createReadOnlyValue(id, position, hint, shown), diagnostics };
  }
  const draftable = control.type === 'TextInput' || control.type === 'ColorPicker';
  if (editable && hint.commit === 'explicit' && draftable) {
    const fragment = projectDraftScalar(context, control, value, position);
    return { ...fragment, diagnostics };
  }
  const write: readonly EventBinding[] = editable
    ? createMutationEvent(
        context,
        {
          kind: 'set',
          path: createPathExpression(position.path),
          value: control.parse(control.typed),
        },
        { when: control.when },
      )
    : [];
  const bindings = createBindingEntry(
    control.node.id,
    control.node.type,
    {
      [control.valueProp]: { value: control.read(createStateValue(context, position.path)) },
      ...control.view?.props,
    },
    { [control.eventName]: [...(control.view?.events ?? []), ...write] },
  );
  const node =
    editor === 'date'
      ? withDatePickerText(control.node, hint.label ?? position.label, hint.description)
      : createFieldNode(id, position, hint, !editable, control.node);
  return { node, bindings, diagnostics };
}

/*** Report owner hints that the chosen scalar control cannot honor instead of dropping them silently. */
function resolveUnusedHints(
  descriptor: StructureStringDescriptor,
  hint: StructurePresentationHint,
  editor: string | undefined,
  position: StructureProjectionPosition,
): readonly StructureProjectionDiagnostic[] {
  const boolean = descriptor.kind === 'scalar' && descriptor.type === 'boolean';
  const unused = [
    ...(hint.options === undefined ? [] : ['options']),
    ...(hint.placeholder === undefined || editor !== 'color' ? [] : ['placeholder']),
    ...(hint.commit === undefined || (!boolean && editor !== 'date') ? [] : ['commit']),
  ];
  return unused.map((name) => ({
    code: 'incompatible-presentation',
    message: `Presentation "${name}" is not compatible with this structure; the default control is used.`,
    path: position.path,
    severity: 'warning',
  }));
}

/*** Say why a designated color position shows text instead of the picker. */
function createNotHexDiagnostic(
  position: StructureProjectionPosition,
): StructureProjectionDiagnostic {
  return {
    code: 'incompatible-presentation',
    message: 'The color picker needs a #RRGGBB value; the default control is used.',
    path: position.path,
    severity: 'warning',
  };
}

/*** Leave a bound owner value unchanged. */
function identity(value: BindingExpression): BindingExpression {
  return value;
}

/*** Pick the existing ZORA control for one scalar type and editor hint. */
function createControl(
  id: string,
  descriptor: StructureStringDescriptor,
  editor: string | undefined,
  placeholder: string | undefined,
  editable: boolean,
): StructureScalarControl {
  if (descriptor.kind === 'scalar' && descriptor.type === 'boolean') {
    return {
      eventName: 'checkedChange',
      node: { id, type: 'Switch', props: { disabled: !editable } },
      parse: identity,
      read: identity,
      type: 'Switch',
      typed: createEventValue('switch.checkedChange', 'checked'),
      valueProp: 'checked',
    };
  }
  if (editor === 'date') {
    return {
      eventName: 'valueChange',
      node: {
        id,
        type: 'DatePicker',
        props: { disabled: !editable, ...(placeholder === undefined ? {} : { placeholder }) },
      },
      parse: identity,
      read: identity,
      type: 'DatePicker',
      typed: createEventValue('datePicker.valueChange', 'value'),
      valueProp: 'value',
    };
  }
  const textual = descriptor.kind === 'constrained-string' || descriptor.type === 'string';
  const parse = textual
    ? identity
    : (text: BindingExpression): BindingExpression => ({
        kind: 'transform',
        transforms: ['number'],
        value: text,
      });
  return {
    eventName: 'changeText',
    node: {
      id,
      type: 'TextInput',
      props: {
        readOnly: false,
        ...(placeholder === undefined ? {} : { placeholder }),
        ...(editor === 'multiline' ? { multiline: true } : {}),
        ...(editor === 'password' ? { secureTextEntry: true } : {}),
      },
    },
    parse,
    // TextInput.value is a string: numeric owner values are read through the Runtime string transform.
    read: textual ? identity : (value) => ({ kind: 'transform', transforms: ['string'], value }),
    type: 'TextInput',
    typed: createEventValue('textInput.changeText', 'value'),
    valueProp: 'value',
  };
}

/*** DatePicker carries its own label and description, so it is not wrapped in a Field. */
function withDatePickerText(node: UiNode, label: string, description: string | undefined): UiNode {
  return {
    ...node,
    props: { ...node.props, label, ...(description === undefined ? {} : { description }) },
  };
}
