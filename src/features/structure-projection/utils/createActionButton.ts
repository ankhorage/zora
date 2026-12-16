import type { EventBinding } from '@ankhorage/contracts';

import type { StructureProjectionFragment } from '../../../types/structure-projection';

import { createBindingEntry } from './createBindingEntry';

/*** Create one outline Button whose press dispatches the given owner mutation bindings. */
export function createActionButton(
  id: string,
  text: string,
  accessibilityLabel: string,
  press: readonly EventBinding[],
): StructureProjectionFragment {
  return {
    node: {
      id,
      type: 'Button',
      props: { accessibilityLabel, children: text, size: 's', variant: 'outline' },
    },
    bindings: createBindingEntry(id, 'Button', {}, { press }),
    diagnostics: [],
  };
}
