import type { StructureDescriptor, StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { projectEnum } from './projectEnum';
import { projectKeyedCollection } from './projectKeyedCollection';
import { projectObject } from './projectObject';
import { projectOrderedList } from './projectOrderedList';
import { projectScalar } from './projectScalar';
import { projectSet } from './projectSet';
import { projectUnion } from './projectUnion';
import { createNodeId } from './utils/createNodeId';
import { createTextFragment } from './utils/createTextFragment';
import { dereferenceDescriptor } from './utils/dereferenceDescriptor';
import { resolveHint } from './utils/resolveHint';

/*** Project one value; an explicit read-only hint removes mutation authority for the whole subtree. */
export function projectNode(
  context: StructureProjectionContext,
  structure: StructureDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  return resolveHint(context, position).readOnly === true
    ? projectKind({ ...context, mutationCapability: undefined }, structure, value, position)
    : projectKind(context, structure, value, position);
}

/*** Project one value to the ZORA control or layout that its structure kind maps to. */
function projectKind(
  context: StructureProjectionContext,
  structure: StructureDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const resolved = dereferenceDescriptor(structure, context.resolveReference, position.path);
  if (!resolved.ok) {
    return {
      node: {
        id: createNodeId(context, position.path),
        type: 'Text',
        props: { text: position.label },
      },
      bindings: {},
      diagnostics: [resolved.diagnostic],
    };
  }
  const { descriptor } = resolved;
  switch (descriptor.kind) {
    case 'scalar':
    case 'constrained-string':
      return projectScalar(context, descriptor, value, position);
    case 'opaque':
      return createTextFragment(createNodeId(context, position.path), `${position.label}: opaque`, {
        emphasis: 'muted',
      });
    case 'enum':
      return projectEnum(context, descriptor, position);
    case 'object':
      return projectObject(context, descriptor, value, position, projectNode);
    case 'ordered-list':
      return projectOrderedList(context, descriptor, value, position, projectNode);
    case 'set':
      return projectSet(context, descriptor, value, position);
    case 'value-map':
    case 'entity-registry':
      return projectKeyedCollection(context, descriptor, value, position, projectNode);
    case 'union':
      return projectUnion(context, descriptor, value, position, projectNode);
  }
}
