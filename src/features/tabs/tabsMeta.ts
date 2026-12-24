import { BOX_PAINT_PROPS } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { LAYOUT_PROPS } from '../layout/constants';

export const tabsMeta = {
  name: 'Tabs',
  category: 'component',
  directManifestNode: true,
  allowedChildren: ['TabList', 'TabPanel'],
  description: 'Owns the active value for an accessible tablist and its panels.',
  events: {
    valueChange: {
      label: 'Value change',
      eventType: 'tabs.valueChange',
      payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
    },
  },
  bindings: {
    props: {
      value: {
        label: 'Value',
        description: 'Current active tab value.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      valueChange: {
        label: 'Value change',
        description: 'Runs when the active tab changes.',
        payload: {
          eventType: 'tabs.valueChange',
          fields: [{ label: 'Value', path: 'value', type: 'string' }],
        },
      },
    },
  },
  props: {
    ...LAYOUT_PROPS,
    ...BOX_PAINT_PROPS,
    overflow: { type: 'enum', category: 'Layout', enum: ['visible', 'hidden'] },
    value: { category: 'State', label: 'Value', type: 'string' },
    defaultValue: { category: 'State', label: 'Default value', type: 'string' },
  },
} as const satisfies ZoraComponentMeta;
