import { ROLE_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

const instanceAuthoring = { authority: 'instance' } as const;

export const audioWaveformProgressMeta = {
  name: 'AudioWaveformProgress',
  category: 'component',
  description:
    'Displays compact seekable playback progress as a waveform with played styling and optional time labels.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Audio progress' },
  bindings: {
    props: {
      data: {
        label: 'Data',
        description: 'Static or precomputed waveform signal, such as a data-source reference.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  events: {
    seek: {
      label: 'Seek',
      eventType: 'audioProgress.seek',
      description: 'Emitted with the position in seconds requested by the user.',
      payloadFields: [{ label: 'Time', path: 'time', type: 'number' }],
    },
  },
  props: {
    data: { type: 'object', category: 'Data', label: 'Data', authoring: instanceAuthoring },
    currentTime: {
      type: 'number',
      category: 'State',
      label: 'Current time (seconds)',
      default: 0,
      authoring: instanceAuthoring,
    },
    duration: {
      type: 'number',
      category: 'State',
      label: 'Duration (seconds)',
      default: 0,
      authoring: instanceAuthoring,
    },
    showTime: {
      type: 'boolean',
      category: 'Content',
      label: 'Show time',
      default: true,
      authoring: instanceAuthoring,
    },
    playedColor: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Played color',
      default: 'primary',
      authoring: instanceAuthoring,
    },
    unplayedColor: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Unplayed color',
      default: 'neutral',
      authoring: instanceAuthoring,
    },
    width: {
      type: 'number',
      category: 'Layout',
      label: 'Width',
      default: 200,
      authoring: instanceAuthoring,
    },
    height: {
      type: 'number',
      category: 'Layout',
      label: 'Height',
      default: 32,
      authoring: instanceAuthoring,
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      default: 'Audio progress',
      authoring: instanceAuthoring,
    },
  },
} as const satisfies ZoraComponentMeta;
