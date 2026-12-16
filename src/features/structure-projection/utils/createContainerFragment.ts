import type { UiNode } from '@ankhorage/contracts';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createNodeId } from './createNodeId';
import { resolveHint } from './resolveHint';

/*** Stack child nodes, inside a titled Card when the position is framed. */
export function createContainerFragment(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  children: readonly UiNode[],
  rest: Omit<StructureProjectionFragment, 'node'>,
): StructureProjectionFragment {
  const id = createNodeId(context, position.path);
  const stack = (stackId: string): UiNode => ({
    id: stackId,
    type: 'View',
    props: { direction: 'column', gap: 'm' },
    children: [...children],
  });
  if (!position.framed) return { ...rest, node: stack(id) };

  const { description, label } = resolveHint(context, position);
  return {
    ...rest,
    node: {
      id,
      type: 'Card',
      props: {
        title: label ?? position.label,
        ...(description === undefined ? {} : { description }),
      },
      children: [stack(`${id}:content`)],
    },
  };
}
