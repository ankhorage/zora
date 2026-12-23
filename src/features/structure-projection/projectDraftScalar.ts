import type { BindingExpression } from '@ankhorage/contracts';
import type { StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
  StructureScalarControl,
} from '../../types/structure-projection';

import { createActionButton } from './utils/createActionButton';
import { createBindingEntry } from './utils/createBindingEntry';
import { createDraftPath } from './utils/createDraftPath';
import { createFieldNode } from './utils/createFieldNode';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createStateValue } from './utils/createStateValue';
import { resolveHint } from './utils/resolveHint';

/***
 * Project a control whose entered value stays in a Runtime draft until Apply writes it. The draft is
 * keyed by the current owner value and cleared once the owner capability acknowledges the write by
 * succeeding, even when it stores a normalized value or publishes it later. A rejected draft is kept.
 */
export function projectDraftScalar(
  context: StructureProjectionContext,
  control: StructureScalarControl,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const id = createNodeId(context, position.path);
  const hint = resolveHint(context, position);
  const draftPath = createDraftPath(
    context,
    { ...position, path: [...position.path, JSON.stringify(value)] },
    'value',
  );
  const draft: BindingExpression = { kind: 'state', path: createLiteral(draftPath) };
  const written = control.parse(draft);
  // The Runtime fills a result slot only when the capability succeeds.
  const acknowledgement = draftPath.join('/');
  const writes = createMutationEvent(
    context,
    { kind: 'set', path: createPathExpression(position.path), value: written },
    // Untyped or unparsable text must never reach the owner as a value-less set.
    { result: acknowledgement, when: { operator: 'exists', source: written } },
  );
  const apply = createActionButton(
    createNodeId(context, position.path, 'apply'),
    context.labels.apply,
    `${context.labels.apply} ${hint.label ?? position.label}`,
    writes.flatMap((write) => [
      write,
      {
        when: {
          operator: 'exists',
          source: { capability: write.target.capability, result: acknowledgement },
        },
        target: { capability: 'state.delete', input: { path: createLiteral(draftPath) } },
      },
    ]),
  );
  const field = createFieldNode(id, position, hint, false, control.node);
  return {
    node: {
      id: createNodeId(context, position.path, 'draft'),
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [field, apply.node],
    },
    bindings: {
      ...createBindingEntry(
        control.node.id,
        control.node.type,
        {
          [control.valueProp]: {
            value: control.read({
              kind: 'fallback',
              value: draft,
              fallback: createStateValue(context, position.path),
            }),
          },
          ...control.view?.props,
        },
        {
          [control.eventName]: [
            ...(control.view?.events ?? []),
            {
              target: {
                capability: 'state.set',
                input: { path: createLiteral(draftPath), value: control.typed },
              },
            },
          ],
        },
      ),
      ...apply.bindings,
    },
    diagnostics: [],
  };
}
