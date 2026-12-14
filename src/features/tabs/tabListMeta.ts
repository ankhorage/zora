import type { ZoraComponentMeta } from '../../types/authoring';

export const tabListMeta = {
  name: 'TabList',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['Tab'],
  description: 'Accessible list of selectable tabs.',
  props: {
    fill: { category: 'Layout', default: false, label: 'Fill', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
