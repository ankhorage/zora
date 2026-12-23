import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

export const chipGroupMeta = {
  name: 'ChipGroup',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Chip group', defaultProps: { items: [] } },
  events: {
    valueChange: {
      label: 'Selection change',
      eventType: 'chipGroup.valueChange',
      payloadFields: [{ path: 'value', type: 'unknown' }],
    },
  },
  bindings: { props: { value: { value: { type: 'unknown' }, acceptsFallback: true } } },
  props: {
    items: {
      type: 'array',
      category: 'Content',
      itemSchema: [
        { key: 'value', schema: { category: 'Identity', type: 'string' } },
        { key: 'label', schema: { category: 'Content', type: 'string' } },
        { key: 'disabled', schema: { category: 'State', type: 'boolean' } },
      ],
    },
    multiple: { category: 'Selection', type: 'boolean' },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
    },
    wrap: { category: 'Layout', type: 'boolean' },
    disabled: { category: 'State', type: 'boolean' },
    size: { type: 'enum', category: 'Style', enum: ['s', 'm', 'l'] },
  },
} as const satisfies ZoraComponentMeta;
