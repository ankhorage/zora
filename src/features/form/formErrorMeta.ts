import type { ZoraComponentMeta } from '../../types/authoring';
export const formErrorMeta = {
  name: 'FormError',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Form error', defaultProps: { error: 'Unable to submit the form.' } },
  bindings: {
    props: {
      error: {
        label: 'Error',
        description: 'Global form or submission error.',
        value: { type: 'unknown' },
        acceptsFallback: true,
      },
    },
  },
  props: { error: { category: 'Content', label: 'Error', type: 'string' } },
} as const satisfies ZoraComponentMeta;
