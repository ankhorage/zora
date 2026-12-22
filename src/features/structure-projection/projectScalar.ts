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
} from '../../types/structure-projection';

import { projectDraftScalar } from './projectDraftScalar';
import { projectOptions } from './projectOptions';
import { createBindingEntry } from './utils/createBindingEntry';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createStateValue } from './utils/createStateValue';
import { createTextFragment } from './utils/createTextFragment';
import { resolveEditor } from './utils/resolveEditor';
import { resolveHint } from './utils/resolveHint';

type StructureStringDescriptor = StructureConstrainedStringDescriptor | StructureScalarDescriptor;

interface Control {
  readonly eventName: string;
  readonly node: UiNode;
  readonly type: string;
  readonly valueProp: string;
  readonly written: BindingExpression;
  /** Turns entered text into the owner value; only TextInput converts. */
  readonly parse: (text: BindingExpression) => BindingExpression;
  readonly read: (value: BindingExpression) => BindingExpression;
}

/*** Project a scalar or constrained string to one bound Field control. */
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
  const editors = resolveEditor(hint, textual ? ['date', 'multiline', 'password'] : [], position);
  const control = createControl(
    editors.editor === 'date' ? id : `${id}:control`,
    descriptor,
    editors.editor,
    hint.placeholder,
    editable,
  );
  const unused = resolveUnusedHints(descriptor, hint, editors.editor, position);
  const diagnostics = [...editors.diagnostics, ...unused];
  if (editable && hint.commit === 'explicit' && control.type === 'TextInput') {
    const fragment = projectDraftScalar(context, control, value, position);
    return { ...fragment, diagnostics };
  }
  const press: readonly EventBinding[] = editable
    ? createMutationEvent(context, {
        kind: 'set',
        path: createPathExpression(position.path),
        value: control.written,
      })
    : [];
  const bindings = createBindingEntry(
    control.node.id,
    control.node.type,
    { [control.valueProp]: { value: control.read(createStateValue(context, position.path)) } },
    { [control.eventName]: press },
  );
  const node =
    editors.editor === 'date'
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
    ...(hint.commit === undefined || (!boolean && editor !== 'date') ? [] : ['commit']),
  ];
  return unused.map((name) => ({
    code: 'incompatible-presentation',
    message: `Presentation "${name}" is not compatible with this structure; the default control is used.`,
    path: position.path,
    severity: 'warning',
  }));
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
): Control {
  if (descriptor.kind === 'scalar' && descriptor.type === 'boolean') {
    return {
      eventName: 'checkedChange',
      node: { id, type: 'Switch', props: { disabled: !editable } },
      parse: identity,
      read: identity,
      type: 'Switch',
      valueProp: 'checked',
      written: createEventValue('switch.checkedChange', 'checked'),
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
      valueProp: 'value',
      written: createEventValue('datePicker.valueChange', 'value'),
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
        readOnly: !editable,
        ...(placeholder === undefined ? {} : { placeholder }),
        ...(editor === 'multiline' ? { multiline: true } : {}),
        ...(editor === 'password' ? { secureTextEntry: true } : {}),
      },
    },
    parse,
    // TextInput.value is a string: numeric owner values are read through the Runtime string transform.
    read: textual ? identity : (value) => ({ kind: 'transform', transforms: ['string'], value }),
    type: 'TextInput',
    valueProp: 'value',
    written: parse(createEventValue('textInput.changeText', 'value')),
  };
}

/*** DatePicker carries its own label and description, so it is not wrapped in a Field. */
function withDatePickerText(node: UiNode, label: string, description: string | undefined): UiNode {
  return {
    ...node,
    props: { ...node.props, label, ...(description === undefined ? {} : { description }) },
  };
}
