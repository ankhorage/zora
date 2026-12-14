import type { ZoraComponentMeta } from '../../types/authoring';

export const paginationMeta = {
  name: 'Pagination',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  description: 'Navigates between pages of a finite result set without changing app routes.',
  blueprint: {
    label: 'Pagination',
    defaultProps: { boundaryCount: 1, compact: false, page: 1, pageCount: 10, siblingCount: 1 },
  },
  bindings: {
    props: {
      page: {
        label: 'Page',
        description: 'Current one-based page.',
        value: { type: 'number' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      pageChange: {
        label: 'Page change',
        description: 'Runs when a new page is requested.',
        payload: {
          eventType: 'pagination.pageChange',
          fields: [{ label: 'Page', path: 'page', type: 'number' }],
        },
      },
    },
  },
  events: {
    pageChange: {
      label: 'Page change',
      eventType: 'pagination.pageChange',
      payloadFields: [{ label: 'Page', path: 'page', type: 'number' }],
    },
  },
  props: {
    page: { category: 'State', default: 1, label: 'Page', type: 'number' },
    pageCount: { category: 'Data', default: 10, label: 'Page count', type: 'number' },
    siblingCount: { category: 'Layout', default: 1, label: 'Sibling count', type: 'number' },
    boundaryCount: { category: 'Layout', default: 1, label: 'Boundary count', type: 'number' },
    showFirstLast: { category: 'Behavior', label: 'Show first/last', type: 'boolean' },
    compact: { category: 'Layout', default: false, label: 'Compact', type: 'boolean' },
    disabled: { category: 'State', label: 'Disabled', type: 'boolean' },
    previousLabel: { category: 'Content', label: 'Previous label', type: 'string' },
    nextLabel: { category: 'Content', label: 'Next label', type: 'string' },
    firstLabel: { category: 'Content', label: 'First label', type: 'string' },
    lastLabel: { category: 'Content', label: 'Last label', type: 'string' },
  },
} as const satisfies ZoraComponentMeta;
