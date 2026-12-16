import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createActionButton } from './createActionButton';
import { createKeyDraftControl } from './createKeyDraftControl';
import { createLiteral } from './createLiteral';
import { createMutationEvent } from './createMutationEvent';
import { createNodeId } from './createNodeId';
import { createPathExpression } from './createPathExpression';

/*** Create a value-map key draft and dispatch the owner-authorized canonical rename-key mutation. */
export function createKeyRenameControl(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const key = position.path.at(-1);
  if (key === undefined) throw new Error('Value-map entries require a key path.');
  const { draft, fragment: field } = createKeyDraftControl(context, position, 'rename-key');
  const rename = createActionButton(
    createNodeId(context, position.path, 'rename'),
    context.labels.rename,
    `${context.labels.rename} ${position.label}`,
    createMutationEvent(context, {
      fromKey: createLiteral(key),
      kind: 'rename-key',
      path: createPathExpression(position.path.slice(0, -1)),
      toKey: draft,
    }),
  );
  return {
    node: {
      id: createNodeId(context, position.path, 'rename-key-actions'),
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [field.node, rename.node],
    },
    bindings: { ...field.bindings, ...rename.bindings },
    diagnostics: [],
  };
}
