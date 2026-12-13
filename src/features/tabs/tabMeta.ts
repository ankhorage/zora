import type { ZoraComponentMeta } from '../../types/authoring';

export const tabMeta = {
  name: 'Tab',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  description: 'One labeled selectable tab within a TabList.',
  blueprint: { label: 'Tab', defaultProps: { label: 'Tab', value: 'tab' } },
  props: {
    value: { category: 'State', label: 'Value', type: 'string' },
    label: { category: 'Content', label: 'Label', type: 'string' },
    disabled: { category: 'State', label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
