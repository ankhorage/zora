import type { BindingExpression, UiNode } from '@ankhorage/contracts';
import type { StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { createActionButton } from './utils/createActionButton';
import { createBindingEntry } from './utils/createBindingEntry';
import { createDraftPath } from './utils/createDraftPath';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createStateValue } from './utils/createStateValue';
import { resolveHint } from './utils/resolveHint';

/***
 * Project a TextInput whose typed text stays in a Runtime draft until Apply writes it. The draft is
 * keyed by the current owner value and cleared once the owner holds the applied value, so an applied
 * draft never reappears when that value returns. A rejected draft is kept.
 */
export function projectDraftScalar(
  context: StructureProjectionContext,
  control: {
    readonly node: UiNode;
    readonly parse: (text: BindingExpression) => BindingExpression;
    readonly read: (value: BindingExpression) => BindingExpression;
  },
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
  const typed = createEventValue('textInput.changeText', 'value');
  const written = control.parse(draft);
  const apply = createActionButton(
    createNodeId(context, position.path, 'apply'),
    context.labels.apply,
    `${context.labels.apply} ${hint.label ?? position.label}`,
    [
      ...createMutationEvent(
        context,
        { kind: 'set', path: createPathExpression(position.path), value: written },
        // Untyped or unparsable text must never reach the owner as a value-less set.
        { operator: 'exists', source: written },
      ),
      {
        when: {
          operator: 'eq',
          source: createStateValue(context, position.path),
          value: written,
        },
        target: { capability: 'state.delete', input: { path: createLiteral(draftPath) } },
      },
    ],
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
          value: {
            value: control.read({
              kind: 'fallback',
              value: draft,
              fallback: createStateValue(context, position.path),
            }),
          },
        },
        {
          changeText: [
            {
              target: {
                capability: 'state.set',
                input: { path: createLiteral(draftPath), value: typed },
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
