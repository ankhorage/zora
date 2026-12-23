import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

const instanceAuthoring = { authority: 'instance' } as const;

export const levelMeterMeta = {
  name: 'LevelMeter',
  category: 'component',
  description: 'Displays a processed level and held peak against an explicit scale.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Level meter' },
  bindings: {
    props: {
      state: {
        label: 'State',
        description: 'Processed level-meter state, such as a data-source reference.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      scale: {
        label: 'Scale',
        description: 'Explicit numeric domain with minimum, maximum and unit.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    state: { type: 'object', category: 'Data', label: 'State', authoring: instanceAuthoring },
    scale: { type: 'object', category: 'Data', label: 'Scale', authoring: instanceAuthoring },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      default: 'primary',
      authoring: instanceAuthoring,
    },
    peakColor: {
      type: 'color',
      category: 'Style',
      label: 'Peak color',
      enum: [...ZORA_COLORS],
      default: 'warning',
      authoring: instanceAuthoring,
    },
    width: {
      type: 'number',
      category: 'Layout',
      label: 'Width',
      default: 160,
      authoring: instanceAuthoring,
    },
    height: {
      type: 'number',
      category: 'Layout',
      label: 'Height',
      default: 12,
      authoring: instanceAuthoring,
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      default: 'Level meter',
      authoring: instanceAuthoring,
    },
  },
} as const satisfies ZoraComponentMeta;
