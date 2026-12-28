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
  const hint = resolveHint(context, position);
  const stack = (stackId: string): UiNode => ({
    id: stackId,
    type: hint.variant === 'collection' ? 'Grid' : 'View',
    props:
      hint.variant === 'collection'
        ? { cols: { base: 1, md: 2 }, gap: 'm' }
        : { direction: 'column', gap: 'm' },
    children: [...children],
  });
  const title = hint.label ?? position.label;
  const unframed = hint.variant === 'property-source' || hint.variant === 'section';
  if (!position.framed && !unframed) return { ...rest, node: stack(id) };
  if (!position.framed || unframed) {
    return {
      ...rest,
      node: {
        id,
        type: 'View',
        props: { direction: 'column', gap: 's' },
        children: [
          ...(position.framed
            ? [
                {
                  id: `${id}:label`,
                  type: 'Text' as const,
                  props: { text: title, variant: 'label' },
                },
                ...(hint.description === undefined
                  ? []
                  : [
                      {
                        id: `${id}:description`,
                        type: 'Text' as const,
                        props: {
                          emphasis: 'muted',
                          text: hint.description,
                          variant: 'bodySmall',
                        },
                      },
                    ]),
              ]
            : []),
          stack(`${id}:content`),
        ],
      },
    };
  }

  return {
    ...rest,
    node: {
      id,
      type: 'Card',
      props: {
        title,
        ...(hint.description === undefined ? {} : { description: hint.description }),
      },
      children: [stack(`${id}:content`)],
    },
  };
}
