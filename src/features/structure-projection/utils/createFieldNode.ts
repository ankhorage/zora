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
  if (hint.variant === 'compact' || hint.variant === 'property-value') {
    return {
      id,
      type: 'View',
      props: {
        align: { md: 'flex-start' },
        direction: { base: 'column', md: 'row' },
        gap: hint.variant === 'compact' ? 'xs' : 's',
      },
      children: [
        {
          id: `${id}:label`,
          type: 'Text',
          props: { text: hint.label ?? position.label, variant: 'label' },
        },
        {
          id: `${id}:value`,
          type: 'View',
          props: { flex: 1, gap: 'xs' },
          children: [
            control,
            ...(hint.description === undefined
              ? []
              : [
                  {
                    id: `${id}:description`,
                    type: 'Text' as const,
                    props: {
                      emphasis: 'muted',
                      text: hint.description,
                      variant: 'bodySmall',
                    },
                  },
                ]),
            ...(hint.helperText === undefined
              ? []
              : [
                  {
                    id: `${id}:helper`,
                    type: 'Text' as const,
                    props: { emphasis: 'muted', text: hint.helperText, variant: 'caption' },
                  },
                ]),
          ],
        },
      ],
    };
  }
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
