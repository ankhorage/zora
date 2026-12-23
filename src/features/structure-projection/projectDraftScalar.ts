import type { BindingExpression } from '@ankhorage/contracts';
import type { StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
  StructureScalarControl,
} from '../../types/structure-projection';

import { createActionButton } from './utils/createActionButton';
import { createApplyEvents } from './utils/createApplyEvents';
import { createBindingEntry } from './utils/createBindingEntry';
import { createDraftPath } from './utils/createDraftPath';
import { createFieldNode } from './utils/createFieldNode';
import { createLiteral } from './utils/createLiteral';
import { createNodeId } from './utils/createNodeId';
import { createStateValue } from './utils/createStateValue';
import { resolveHint } from './utils/resolveHint';

/***
 * Project a control whose entered value stays in a Runtime draft until Apply writes it. The draft is
 * stored once per position together with the owner value it was typed over, and is shown only while
 * that value is current. An acknowledged write clears the submitted draft, keeps input typed since,
 * and a rejected write keeps the draft.
 */
export function projectDraftScalar(
  context: StructureProjectionContext,
  control: StructureScalarControl,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const id = createNodeId(context, position.path);
  const hint = resolveHint(context, position);
  const draftPath = createDraftPath(context, position, 'value');
  const current = createStateValue(context, position.path);
  const draftText = createDraftText(draftPath, current);
  const apply = createActionButton(
    createNodeId(context, position.path, 'apply'),
    context.labels.apply,
    `${context.labels.apply} ${hint.label ?? position.label}`,
    createApplyEvents(context, {
      draftPath,
      draftText,
      parse: control.parse,
      path: position.path,
      submittedPath: createDraftPath(context, position, 'submitted'),
    }),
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
              value: draftText,
              fallback: current,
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
                input: {
                  path: createLiteral(draftPath),
                  value: { kind: 'object', fields: { base: current, text: control.typed } },
                },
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

/*** The draft text, missing unless the draft was typed over the current owner value. */
function createDraftText(
  draftPath: readonly string[],
  current: BindingExpression,
): BindingExpression {
  const matching: BindingExpression = {
    kind: 'filter',
    source: { kind: 'array', items: [{ kind: 'state', path: createLiteral(draftPath) }] },
    rules: [{ path: 'base', value: current }],
  };
  return {
    kind: 'lookup',
    source: { kind: 'transform', transforms: ['length'], value: matching },
    cases: [{ key: 1, value: { kind: 'state', path: createLiteral([...draftPath, 'text']) } }],
    // Nothing is stored below `missing`, so this read yields no value.
    fallback: { kind: 'state', path: createLiteral([...draftPath, 'missing']) },
  };
}
