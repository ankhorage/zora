import { ROLE_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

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
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Color',
      default: 'primary',
      authoring: instanceAuthoring,
    },
    peakColor: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Peak color',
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
