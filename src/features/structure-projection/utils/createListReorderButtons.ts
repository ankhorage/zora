import type { BindingExpression } from '@ankhorage/contracts';
import type { StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createActionButton } from './createActionButton';
import { createLiteral } from './createLiteral';
import { createMutationEvent } from './createMutationEvent';
import { createNodeId } from './createNodeId';
import { createPathExpression } from './createPathExpression';
import { isEditable } from './isEditable';

/*** Create adjacent-order controls that dispatch canonical ordered-list moves through the owner mutation path. */
export function createListReorderButtons(
  context: StructureProjectionContext,
  listPosition: StructureProjectionPosition,
  itemPosition: StructureProjectionPosition,
  items: readonly StructureValue[],
  index: number,
): readonly StructureProjectionFragment[] {
  const actions = [
    ...(index === 0 || !isEditable(context, createListItemPosition(listPosition, index - 1))
      ? []
      : [createReorderButton(context, listPosition, itemPosition, items, index, -1)]),
    ...(index + 1 === items.length ||
    !isEditable(context, createListItemPosition(listPosition, index + 1))
      ? []
      : [createReorderButton(context, listPosition, itemPosition, items, index, 1)]),
  ];
  return actions;
}

/*** Move one positional item by one slot through Structure's atomic ordered-list mutation. */
function createReorderButton(
  context: StructureProjectionContext,
  listPosition: StructureProjectionPosition,
  itemPosition: StructureProjectionPosition,
  items: readonly StructureValue[],
  index: number,
  offset: -1 | 1,
): StructureProjectionFragment {
  const destination = index + offset;
  const direction = offset < 0 ? 'up' : 'down';
  const label = offset < 0 ? context.labels.moveUp : context.labels.moveDown;
  const expectedList: BindingExpression = {
    kind: 'array',
    items: items.map(createLiteral),
  };
  return createActionButton(
    createNodeId(context, itemPosition.path, `move-${direction}`),
    label,
    `${label} ${itemPosition.label}`,
    createMutationEvent(context, {
      destinationIndex: createLiteral(destination),
      expectedList,
      kind: 'move-ordered-list-item',
      path: createPathExpression(listPosition.path),
      sourceIndex: createLiteral(index),
    }),
  );
}

/*** Describe one list item position so adjacent editability can be checked before a move is emitted. */
function createListItemPosition(
  listPosition: StructureProjectionPosition,
  index: number,
): StructureProjectionPosition {
  return {
    framed: true,
    label: String(index),
    path: [...listPosition.path, String(index)],
    pattern: [...listPosition.pattern, '*'],
  };
}
