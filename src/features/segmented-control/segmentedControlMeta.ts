import type { ZoraComponentMeta } from '../../types/authoring';

export const segmentedControlMeta = {
  name: 'SegmentedControl',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Segmented control',
    defaultProps: { items: [], presentation: 'text' },
  },
  events: {
    valueChange: {
      label: 'Selection change',
      eventType: 'segmentedControl.valueChange',
      payloadFields: [{ path: 'value', type: 'string' }],
    },
  },
  bindings: { props: { value: { value: { type: 'string' }, acceptsFallback: true } } },
  props: {
    items: {
      type: 'array',
      category: 'Content',
      itemSchema: [
        { key: 'value', schema: { type: 'string', category: 'Identity' } },
        { key: 'label', schema: { type: 'string', category: 'Content' } },
        { key: 'disabled', schema: { type: 'boolean', category: 'State' } },
      ],
    },
    presentation: {
      type: 'enum',
      category: 'Content',
      label: 'Presentation',
      enum: ['text', 'icon', 'icon-text'],
      default: 'text',
    },
    disabled: { type: 'boolean', category: 'State' },
    size: { type: 'enum', category: 'Style', enum: ['s', 'm', 'l'] },
  },
} as const satisfies ZoraComponentMeta;
