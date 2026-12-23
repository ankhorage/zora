import type { BindingExpression } from '@ankhorage/contracts';
import type { StructureDescriptor, StructureValueResult } from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';

import type {
  StructureProjectionCollected,
  StructureProjectionContext,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { collectFragments } from './collectFragments';
import { createActionButton } from './createActionButton';
import { createKeyDraftControl } from './createKeyDraftControl';
import { createLiteral } from './createLiteral';
import { createMutationEvent } from './createMutationEvent';
import { createNodeId } from './createNodeId';
import { createPathExpression } from './createPathExpression';
import { dereferenceDescriptor } from './dereferenceDescriptor';

interface KeyAddInput {
  readonly existing: readonly string[];
  readonly key: StructureDescriptor;
  /** Registry identity field that must equal the typed key. */
  readonly identityField?: string;
  /** `hintKey` is the path segment whose presentation hint applies: the key, or `*` when typed. */
  readonly createEntry: (key: string, hintKey: string) => StructureValueResult;
}

/*** Offer one Add control per missing allowed key, or a typed-key draft for open string keys. */
export function createKeyAddControls(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  input: KeyAddInput,
): StructureProjectionCollected {
  const key = dereferenceDescriptor(input.key, context.resolveReference, position.path);
  const warn = (message: string): StructureProjectionCollected => ({
    ...collectFragments([]),
    diagnostics: [
      { code: 'unsupported-editing', message, path: position.path, severity: 'warning' },
    ],
  });
  if (!key.ok) return { ...collectFragments([]), diagnostics: [key.diagnostic] };

  const { descriptor } = key;
  if (descriptor.kind === 'scalar' && descriptor.type === 'string') {
    return createOpenKeyControls(context, position, input);
  }
  if (descriptor.kind === 'enum' && descriptor.values.every((value) => typeof value === 'string')) {
    const missing = descriptor.values.filter(
      (value): value is string => typeof value === 'string' && !input.existing.includes(value),
    );
    return collectFragments(
      missing.flatMap((name) => {
        const entry = input.createEntry(name, name);
        return entry.ok
          ? [
              createActionButton(
                createNodeId(context, [...position.path, name], 'add'),
                context.labels.add,
                `${context.labels.add} ${name}`,
                createMutationEvent(context, {
                  kind: 'set',
                  path: createPathExpression([...position.path, name]),
                  value: createLiteral(entry.value),
                }),
              ),
            ]
          : [];
      }),
    );
  }
  return warn('Collection keys must be strings or string enums to add entries.');
}

/*** A typed-key draft kept in Runtime state plus an Add that never overwrites an existing key. */
function createOpenKeyControls(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  input: KeyAddInput,
): StructureProjectionCollected {
  const { draft, fragment: control } = createKeyDraftControl(context, position, 'new-key');
  const sample = input.createEntry('new', '*');
  if (!sample.ok) {
    return {
      ...collectFragments([]),
      diagnostics: [
        {
          code: sample.diagnostic.code,
          message: `Cannot offer to add entries: ${sample.diagnostic.message}`,
          path: position.path,
          severity: 'warning',
        },
      ],
    };
  }

  const keyed: BindingExpression = {
    kind: 'state',
    path: createPathExpression([...context.statePath, ...position.path, draft]),
  };
  const value =
    input.identityField !== undefined && isRecord(sample.value)
      ? ({
          kind: 'object',
          fields: {
            ...Object.fromEntries(
              Object.entries(sample.value).map(([name, field]) => [name, createLiteral(field)]),
            ),
            [input.identityField]: draft,
          },
        } satisfies BindingExpression)
      : createLiteral(sample.value);
  const add = createActionButton(
    createNodeId(context, position.path, 'add'),
    context.labels.add,
    `${context.labels.add} ${position.label}`,
    createMutationEvent(
      context,
      { kind: 'set', path: createPathExpression([...position.path, draft]), value },
      { when: { operator: 'notExists', source: keyed } },
    ),
  );
  return collectFragments([control, add]);
}
