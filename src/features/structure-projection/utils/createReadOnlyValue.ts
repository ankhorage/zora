import type { BindingExpression, UiNode } from '@ankhorage/contracts';

import type {
  StructurePresentationHint,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

import { createBindingEntry } from './createBindingEntry';
import { createTextFragment } from './createTextFragment';

/***
 * Show a position without mutation authority as a labelled value instead of a form control. An owner
 * value is bound at Runtime; static text stands in where the value must not reach the node.
 */
export function createReadOnlyValue(
  id: string,
  position: StructureProjectionPosition,
  hint: StructurePresentationHint,
  value: BindingExpression | string,
): Pick<StructureProjectionFragment, 'bindings' | 'node'> {
  const valueId = `${id}:control`;
  const shown: UiNode = {
    id: valueId,
    type: 'Text',
    props: typeof value === 'string' ? { text: value } : {},
  };
  /*** One optional line of position copy around the value. */
  const line = (name: string, text: string | undefined, props: Record<string, unknown>) =>
    text === undefined ? [] : [createTextFragment(`${id}:${name}`, text, props).node];
  const compact = hint.variant === 'compact' || hint.variant === 'property-value';
  return {
    node: compact
      ? {
          id,
          type: 'View',
          props: {
            align: { md: 'flex-start' },
            direction: { base: 'column', md: 'row' },
            gap: hint.variant === 'compact' ? 'xs' : 's',
          },
          children: [
            ...line('label', hint.label ?? position.label, {
              variant: 'label',
              weight: 'semiBold',
            }),
            {
              id: `${id}:value`,
              type: 'View',
              props: { flex: 1, gap: 'xs' },
              children: [
                shown,
                ...line('description', hint.description, {
                  emphasis: 'muted',
                  variant: 'bodySmall',
                }),
                ...line('helper', hint.helperText, { emphasis: 'muted', variant: 'caption' }),
              ],
            },
          ],
        }
      : {
          id,
          type: 'View',
          props: { direction: 'column', gap: 'xs' },
          children: [
            ...line('label', hint.label ?? position.label, {
              variant: 'label',
              weight: 'semiBold',
            }),
            ...line('description', hint.description, { emphasis: 'muted', variant: 'bodySmall' }),
            shown,
            ...line('helper', hint.helperText, { emphasis: 'muted', variant: 'caption' }),
          ],
        },
    bindings:
      typeof value === 'string' ? {} : createBindingEntry(valueId, 'Text', { text: { value } }),
  };
}
