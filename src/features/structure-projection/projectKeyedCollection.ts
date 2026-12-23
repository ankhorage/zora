import { createInitialRegistryEntry, createInitialValue } from '@ankhorage/structure';
import type {
  StructureEntityRegistryDescriptor,
  StructureValue,
  StructureValueMapDescriptor,
} from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';

import type {
  StructureProjectChild,
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { collectFragments } from './utils/collectFragments';
import { combineCollected } from './utils/combineCollected';
import { createAddValue } from './utils/createAddValue';
import { createContainerFragment } from './utils/createContainerFragment';
import { createEntryNode } from './utils/createEntryNode';
import { createKeyAddControls } from './utils/createKeyAddControls';
import { createKeyRenameControl } from './utils/createKeyRenameControl';
import { createNodeId } from './utils/createNodeId';
import { createTextFragment } from './utils/createTextFragment';
import { isEditable } from './utils/isEditable';

/*** Project keyed entries; value-map keys can rename while entity-registry identities stay immutable. */
export function projectKeyedCollection(
  context: StructureProjectionContext,
  descriptor: StructureEntityRegistryDescriptor | StructureValueMapDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const record = isRecord(value) ? value : {};
  const editable = isEditable(context, position);
  const identityField =
    descriptor.kind === 'entity-registry' ? descriptor.identityField : undefined;
  const entries = Object.entries(record).map(([key, entry]) => {
    const entryPosition: StructureProjectionPosition = {
      framed: true,
      label: key,
      path: [...position.path, key],
      pattern: [...position.pattern, '*'],
      ...(identityField === undefined ? {} : { omit: [identityField] }),
    };
    return createEntryNode(
      context,
      entryPosition,
      project(context, descriptor.value, entry, entryPosition),
      isEditable(context, entryPosition),
      descriptor.kind === 'value-map' && isEditable(context, entryPosition)
        ? [createKeyRenameControl(context, entryPosition)]
        : [],
    );
  });
  const empty =
    entries.length === 0
      ? [
          createTextFragment(createNodeId(context, position.path, 'empty'), context.labels.empty, {
            emphasis: 'muted',
          }),
        ]
      : [];
  const add = editable
    ? createKeyAddControls(context, position, {
        createEntry: (key, hintKey) =>
          createAddValue(
            context,
            descriptor.value,
            {
              framed: true,
              label: hintKey,
              path: [...position.path, hintKey],
              pattern: [...position.pattern, '*'],
            },
            () =>
              descriptor.kind === 'entity-registry'
                ? createInitialRegistryEntry(descriptor, key, {
                    resolveReference: context.resolveReference,
                  })
                : createInitialValue(descriptor.value, {
                    resolveReference: context.resolveReference,
                  }),
            identityField === undefined ? {} : { [identityField]: key },
          ),
        existing: Object.keys(record),
        key: descriptor.key,
        ...(identityField === undefined ? {} : { identityField }),
      })
    : collectFragments([]);

  const collected = combineCollected([collectFragments([...entries, ...empty]), add]);
  return createContainerFragment(context, position, collected.nodes, collected);
}
