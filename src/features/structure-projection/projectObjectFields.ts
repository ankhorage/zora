import { createInitialValue } from '@ankhorage/structure';
import type { StructureObjectDescriptor, StructureValue } from '@ankhorage/structure';
import { isRecord, readOwnProperty } from '@ankhorage/utility/object';

import type {
  StructureProjectChild,
  StructureProjectionCollected,
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { collectFragments } from './utils/collectFragments';
import { createActionButton } from './utils/createActionButton';
import { createAddValue } from './utils/createAddValue';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createTextFragment } from './utils/createTextFragment';
import { resolveHint } from './utils/resolveHint';

/*** Project the fields of an object as sibling nodes; absent optional fields become inherited text or an add control. */
export function projectObjectFields(
  context: StructureProjectionContext,
  descriptor: StructureObjectDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
  omitted: readonly string[] = [],
): StructureProjectionCollected {
  const record = isRecord(value) ? value : {};
  const fragments = Object.entries(descriptor.fields)
    .filter(([name]) => !omitted.includes(name) && position.omit?.includes(name) !== true)
    .map(([name, field]) => {
      const fieldPosition: StructureProjectionPosition = {
        framed: true,
        label: name,
        path: [...position.path, name],
        pattern: [...position.pattern, name],
      };
      const current = readOwnProperty<StructureValue>(record, name);
      return current === undefined
        ? projectAbsentField(context, field, fieldPosition)
        : projectPresentField(context, field, current, fieldPosition, project);
    });
  return collectFragments(fragments);
}

/*** Project a present field; an optional one also gets a remove control. */
function projectPresentField(
  context: StructureProjectionContext,
  field: StructureObjectDescriptor['fields'][string],
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const fragment = project(context, field.value, value, position);
  if (field.optional !== true || context.mutationCapability === undefined) return fragment;
  if (resolveHint(context, position).readOnly === true) return fragment;

  const id = createNodeId(context, position.path, 'optional');
  const remove = createActionButton(
    createNodeId(context, position.path, 'remove'),
    context.labels.remove,
    `${context.labels.remove} ${resolveHint(context, position).label ?? position.label}`,
    createMutationEvent(context, { kind: 'unset', path: createPathExpression(position.path) }),
  );
  const collected = collectFragments([fragment, remove]);
  return {
    node: {
      id,
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [...collected.nodes],
    },
    bindings: collected.bindings,
    diagnostics: collected.diagnostics,
  };
}

/*** Project an absent optional field as inherited or "not set" text, with an add control when editable. */
function projectAbsentField(
  context: StructureProjectionContext,
  field: StructureObjectDescriptor['fields'][string],
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const hint = resolveHint(context, position);
  const label = hint.label ?? position.label;
  const text = createTextFragment(
    createNodeId(context, position.path),
    `${label}: ${hint.inherited ?? context.labels.notSet}`,
    { emphasis: 'muted' },
  );
  if (context.mutationCapability === undefined || hint.readOnly === true) return text;

  const initial = createAddValue(context, field.value, position, () =>
    createInitialValue(field.value, { resolveReference: context.resolveReference }),
  );
  if (!initial.ok) {
    return {
      ...text,
      diagnostics: [
        {
          code: initial.diagnostic.code,
          message: `Cannot offer to add "${label}": ${initial.diagnostic.message}`,
          path: position.path,
          severity: 'warning',
        },
      ],
    };
  }
  const add = createActionButton(
    createNodeId(context, position.path, 'add'),
    context.labels.add,
    `${context.labels.add} ${label}`,
    createMutationEvent(context, {
      kind: 'set',
      path: createPathExpression(position.path),
      value: createLiteral(initial.value),
    }),
  );
  const collected = collectFragments([text, add]);
  return {
    node: {
      id: createNodeId(context, position.path, 'optional'),
      type: 'View',
      props: { direction: 'column', gap: 's' },
      children: [...collected.nodes],
    },
    bindings: collected.bindings,
    diagnostics: collected.diagnostics,
  };
}
