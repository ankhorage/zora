import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

const instanceAuthoring = { authority: 'instance' } as const;

export const waveformMeta = {
  name: 'Waveform',
  category: 'component',
  description:
    'Displays static or precomputed signal data as a themed waveform with optional progress and seek interaction.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Waveform' },
  bindings: {
    props: {
      data: {
        label: 'Data',
        description: 'Static or precomputed waveform signal, such as a data-source reference.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      range: {
        label: 'Range',
        description: 'Normalized displayed interval.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  events: {
    seek: {
      label: 'Seek',
      eventType: 'waveform.seek',
      description: 'Emitted with the normalized position requested by the user.',
      payloadFields: [{ label: 'ProgressBar', path: 'progress', type: 'number' }],
    },
    rangeChange: {
      label: 'Range change',
      eventType: 'waveform.rangeChange',
      description: 'Emitted with the normalized interval requested by the user.',
      payloadFields: [
        { label: 'Start', path: 'start', type: 'number' },
        { label: 'End', path: 'end', type: 'number' },
      ],
    },
  },
  props: {
    data: { type: 'object', category: 'Data', label: 'Data', authoring: instanceAuthoring },
    progress: {
      type: 'number',
      category: 'State',
      label: 'ProgressBar',
      authoring: instanceAuthoring,
    },
    range: { type: 'object', category: 'State', label: 'Range', authoring: instanceAuthoring },
    variant: {
      type: 'enum',
      category: 'Style',
      label: 'Variant',
      enum: ['bars', 'filled', 'line'],
      default: 'bars',
      authoring: instanceAuthoring,
    },
    color: {
      type: 'enum',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      default: 'neutral',
      authoring: instanceAuthoring,
    },
    progressColor: {
      type: 'enum',
      category: 'Style',
      label: 'ProgressBar color',
      enum: [...ZORA_COLORS],
      default: 'primary',
      authoring: instanceAuthoring,
    },
    barGap: { type: 'number', category: 'Style', label: 'Bar gap', authoring: instanceAuthoring },
    maximumColumns: {
      type: 'number',
      category: 'Data',
      label: 'Maximum columns',
      authoring: instanceAuthoring,
    },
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
      default: 64,
      authoring: instanceAuthoring,
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      default: 'Waveform',
      authoring: instanceAuthoring,
    },
  },
} as const satisfies ZoraComponentMeta;
