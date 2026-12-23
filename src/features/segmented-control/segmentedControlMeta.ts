import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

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
        { key: 'value', schema: { category: 'Identity', type: 'string' } },
        { key: 'label', schema: { category: 'Content', type: 'string' } },
        { key: 'icon', schema: { category: 'Content', type: 'object' } },
        { key: 'disabled', schema: { category: 'State', type: 'boolean' } },
      ],
    },
    value: { category: 'Selection', label: 'Value', type: 'string' },
    presentation: {
      type: 'enum',
      category: 'Content',
      label: 'Presentation',
      enum: ['text', 'icon', 'icon-text'],
      default: 'text',
    },
    disabled: { category: 'State', type: 'boolean' },
    color: { type: 'color', category: 'Style', label: 'Color', enum: [...ZORA_COLORS] },
    size: { type: 'enum', category: 'Style', enum: ['s', 'm', 'l'] },
  },
} as const satisfies ZoraComponentMeta;
