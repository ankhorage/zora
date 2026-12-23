import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

const instanceAuthoring = { authority: 'instance' } as const;

export const spectrumAnalyzerMeta = {
  name: 'SpectrumAnalyzer',
  category: 'component',
  description:
    'Displays precomputed frequency bins against explicit frequency and magnitude scales.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Spectrum analyzer' },
  bindings: {
    props: {
      data: {
        label: 'Data',
        description: 'Precomputed frequency bins, such as a data-source reference.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      frequencyScale: {
        label: 'Frequency scale',
        description: 'Explicit frequency axis scale.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      magnitudeScale: {
        label: 'Magnitude scale',
        description: 'Explicit magnitude axis scale.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    data: { type: 'object', category: 'Data', label: 'Data', authoring: instanceAuthoring },
    frequencyScale: {
      type: 'object',
      category: 'Data',
      label: 'Frequency scale',
      authoring: instanceAuthoring,
    },
    magnitudeScale: {
      type: 'object',
      category: 'Data',
      label: 'Magnitude scale',
      authoring: instanceAuthoring,
    },
    color: {
      type: 'color',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      default: 'primary',
      authoring: instanceAuthoring,
    },
    barGap: { type: 'number', category: 'Style', label: 'Bar gap', authoring: instanceAuthoring },
    width: {
      type: 'number',
      category: 'Layout',
      label: 'Width',
      default: 240,
      authoring: instanceAuthoring,
    },
    height: {
      type: 'number',
      category: 'Layout',
      label: 'Height',
      default: 96,
      authoring: instanceAuthoring,
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      default: 'Spectrum analyzer',
      authoring: instanceAuthoring,
    },
  },
} as const satisfies ZoraComponentMeta;
