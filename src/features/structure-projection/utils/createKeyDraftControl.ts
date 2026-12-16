import type { BindingExpression } from '@ankhorage/contracts';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createBindingEntry } from './createBindingEntry';
import { createDraftPath } from './createDraftPath';
import { createEventValue } from './createEventValue';
import { createFieldNode } from './createFieldNode';
import { createLiteral } from './createLiteral';
import { createNodeId } from './createNodeId';

interface KeyDraftControl {
  readonly draft: BindingExpression;
  readonly draftPath: readonly string[];
  readonly fragment: StructureProjectionFragment;
}

/*** Create one Runtime-backed key draft TextInput for adding or renaming a keyed collection entry. */
export function createKeyDraftControl(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  role: 'new-key' | 'rename-key',
): KeyDraftControl {
  const draftPath = createDraftPath(context, position, role);
  const draft: BindingExpression = { kind: 'state', path: createLiteral(draftPath) };
  const inputId = createNodeId(context, position.path, role);
  const controlId = `${inputId}:control`;
  return {
    draft,
    draftPath,
    fragment: {
      node: createFieldNode(inputId, { ...position, label: context.labels.newKey }, {}, false, {
        id: controlId,
        type: 'TextInput',
        props: {},
      }),
      bindings: createBindingEntry(
        controlId,
        'TextInput',
        { value: { value: draft } },
        {
          changeText: [
            {
              target: {
                capability: 'state.set',
                input: {
                  path: createLiteral(draftPath),
                  value: createEventValue('textInput.changeText', 'value'),
                },
              },
            },
          ],
        },
      ),
      diagnostics: [],
    },
  };
}
