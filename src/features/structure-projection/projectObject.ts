import type { StructureObjectDescriptor, StructureValue } from '@ankhorage/structure';

import type {
  StructureProjectChild,
  StructureProjectionContext,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { projectObjectFields } from './projectObjectFields';
import { createContainerFragment } from './utils/createContainerFragment';

/*** Project an object as one container of its field nodes. */
export function projectObject(
  context: StructureProjectionContext,
  descriptor: StructureObjectDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const collected = projectObjectFields(context, descriptor, value, position, project);
  return createContainerFragment(context, position, collected.nodes, collected);
}
