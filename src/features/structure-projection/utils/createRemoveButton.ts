import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createActionButton } from './createActionButton';
import { createMutationEvent } from './createMutationEvent';
import { createNodeId } from './createNodeId';
import { createPathExpression } from './createPathExpression';
import { resolveHint } from './resolveHint';

/*** Create the Button that unsets one list item, collection entry or set member. */
export function createRemoveButton(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  return createActionButton(
    createNodeId(context, position.path, 'remove'),
    context.labels.remove,
    `${context.labels.remove} ${resolveHint(context, position).label ?? position.label}`,
    createMutationEvent(context, { kind: 'unset', path: createPathExpression(position.path) }),
  );
}
