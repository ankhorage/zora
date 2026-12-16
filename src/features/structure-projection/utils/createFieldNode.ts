import type { UiNode } from '@ankhorage/contracts';

import type {
  StructurePresentationHint,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

/*** Wrap one form control with the label, description and helper text of its position. */
export function createFieldNode(
  id: string,
  position: StructureProjectionPosition,
  hint: StructurePresentationHint,
  readOnly: boolean,
  control: UiNode,
): UiNode {
  return {
    id,
    type: 'Field',
    props: {
      label: hint.label ?? position.label,
      ...(hint.description === undefined ? {} : { description: hint.description }),
      ...(hint.helperText === undefined ? {} : { helperText: hint.helperText }),
      ...(readOnly ? { readOnly: true } : {}),
    },
    children: [control],
  };
}
