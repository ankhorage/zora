import { createInitialValue } from '@ankhorage/structure';
import type { StructureOrderedListDescriptor, StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectChild,
  StructureProjectionCollected,
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { collectFragments } from './utils/collectFragments';
import { combineCollected } from './utils/combineCollected';
import { createActionButton } from './utils/createActionButton';
import { createAddValue } from './utils/createAddValue';
import { createContainerFragment } from './utils/createContainerFragment';
import { createEntryNode } from './utils/createEntryNode';
import { createListReorderButtons } from './utils/createListReorderButtons';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createTextFragment } from './utils/createTextFragment';
import { isEditable } from './utils/isEditable';

/*** Project an ordered list item by item, retaining positional order and duplicate values. */
export function projectOrderedList(
  context: StructureProjectionContext,
  descriptor: StructureOrderedListDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const items = Array.isArray(value) ? (value as readonly StructureValue[]) : [];
  const editable = isEditable(context, position);
  const entries = items.map((item, index) => {
    const itemPosition: StructureProjectionPosition = {
      framed: true,
      label: String(index),
      path: [...position.path, String(index)],
      pattern: [...position.pattern, '*'],
    };
    const itemEditable = isEditable(context, itemPosition);
    return createEntryNode(
      context,
      itemPosition,
      project(context, descriptor.item, item, itemPosition),
      itemEditable,
      itemEditable ? createListReorderButtons(context, position, itemPosition, items, index) : [],
    );
  });
  const empty =
    items.length === 0
      ? [
          createTextFragment(createNodeId(context, position.path, 'empty'), context.labels.empty, {
            emphasis: 'muted',
          }),
        ]
      : [];
  const append = editable
    ? createAppendControl(context, descriptor, position, items.length)
    : collectFragments([]);

  const collected = combineCollected([collectFragments([...entries, ...empty]), append]);
  return createContainerFragment(context, position, collected.nodes, collected);
}

/*** Append one initial item at the next index. */
function createAppendControl(
  context: StructureProjectionContext,
  descriptor: StructureOrderedListDescriptor,
  position: StructureProjectionPosition,
  length: number,
): StructureProjectionCollected {
  const itemPosition: StructureProjectionPosition = {
    framed: true,
    label: String(length),
    path: [...position.path, String(length)],
    pattern: [...position.pattern, '*'],
  };
  const initial = createAddValue(context, descriptor.item, itemPosition, () =>
    createInitialValue(descriptor.item, { resolveReference: context.resolveReference }),
  );
  if (!initial.ok) {
    return {
      ...collectFragments([]),
      diagnostics: [
        {
          code: initial.diagnostic.code,
          message: `Cannot offer to append: ${initial.diagnostic.message}`,
          path: position.path,
          severity: 'warning',
        },
      ],
    };
  }
  return collectFragments([
    createActionButton(
      createNodeId(context, position.path, 'add'),
      context.labels.add,
      `${context.labels.add} ${position.label}`,
      createMutationEvent(context, {
        kind: 'set',
        path: createPathExpression([...position.path, String(length)]),
        value: createLiteral(initial.value),
      }),
    ),
  ]);
}
