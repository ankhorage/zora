import type { BindingExpression } from '@ankhorage/contracts';
import type { StructureSetDescriptor, StructureValue } from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { collectFragments } from './utils/collectFragments';
import { combineCollected } from './utils/combineCollected';
import { createBindingEntry } from './utils/createBindingEntry';
import { createContainerFragment } from './utils/createContainerFragment';
import { createEntryNode } from './utils/createEntryNode';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createKeyAddControls } from './utils/createKeyAddControls';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createStateValue } from './utils/createStateValue';
import { createTextFragment } from './utils/createTextFragment';
import { dereferenceDescriptor } from './utils/dereferenceDescriptor';
import { isEditable } from './utils/isEditable';

/*** Project a set: one Switch per member of a finite set, or removable members with a typed-key add. */
export function projectSet(
  context: StructureProjectionContext,
  descriptor: StructureSetDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const members = isRecord(value) ? Object.keys(value) : [];
  const editable = isEditable(context, position);
  const member = dereferenceDescriptor(descriptor.member, context.resolveReference, position.path);
  if (!member.ok) {
    return {
      node: {
        id: createNodeId(context, position.path),
        type: 'Text',
        props: { text: position.label },
      },
      bindings: {},
      diagnostics: [member.diagnostic],
    };
  }

  const allowed =
    member.descriptor.kind === 'enum' &&
    member.descriptor.values.every((candidate) => typeof candidate === 'string')
      ? member.descriptor.values.map(String)
      : undefined;
  const collected =
    allowed === undefined
      ? combineCollected([
          collectFragments(
            members.map((name) => {
              const memberPosition: StructureProjectionPosition = {
                framed: false,
                label: name,
                path: [...position.path, name],
                pattern: [...position.pattern, '*'],
              };
              return createEntryNode(
                context,
                memberPosition,
                createTextFragment(createNodeId(context, memberPosition.path), name),
                isEditable(context, memberPosition),
              );
            }),
          ),
          members.length === 0
            ? collectFragments([
                createTextFragment(
                  createNodeId(context, position.path, 'empty'),
                  context.labels.empty,
                  {
                    emphasis: 'muted',
                  },
                ),
              ])
            : collectFragments([]),
          editable
            ? createKeyAddControls(context, position, {
                createEntry: () => ({ ok: true, value: true }),
                existing: members,
                key: descriptor.member,
              })
            : collectFragments([]),
        ])
      : collectFragments(allowed.map((name) => createMemberSwitch(context, position, name)));
  return createContainerFragment(context, position, collected.nodes, collected);
}

/*** One Switch per allowed member: on adds the member with true, off removes it. */
function createMemberSwitch(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  name: string,
): StructureProjectionFragment {
  const memberPosition: StructureProjectionPosition = {
    framed: false,
    label: name,
    path: [...position.path, name],
    pattern: [...position.pattern, '*'],
  };
  const editable = isEditable(context, memberPosition);
  const id = createNodeId(context, memberPosition.path);
  const controlId = `${id}:control`;
  const checked = createEventValue('switch.checkedChange', 'checked');
  const path = createPathExpression(memberPosition.path);
  const when = (state: boolean) => ({
    operator: 'eq' as const,
    source: checked,
    value: createLiteral(state),
  });
  const membership: BindingExpression = {
    kind: 'fallback',
    value: createStateValue(context, memberPosition.path),
    fallback: createLiteral(false),
  };
  return {
    node: createFieldNode(id, memberPosition, {}, !editable, {
      id: controlId,
      type: 'Switch',
      props: { disabled: !editable },
    }),
    bindings: createBindingEntry(
      controlId,
      'Switch',
      { checked: { value: membership } },
      {
        checkedChange: editable
          ? [
              ...createMutationEvent(
                context,
                { kind: 'set', path, value: createLiteral(true) },
                { when: when(true) },
              ),
              ...createMutationEvent(context, { kind: 'unset', path }, { when: when(false) }),
            ]
          : [],
      },
    ),
    diagnostics: [],
  };
}
