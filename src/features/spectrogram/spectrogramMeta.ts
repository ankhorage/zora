import type { ZoraComponentMeta } from '../../types/authoring';

const instanceAuthoring = { authority: 'instance' } as const;

export const spectrogramMeta = {
  name: 'Spectrogram',
  category: 'component',
  description:
    'Displays a bounded time-frequency history with explicit scales and a themed palette.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Spectrogram' },
  bindings: {
    props: {
      data: {
        label: 'Data',
        description: 'Bounded spectrogram history, such as a data-source reference.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      scales: {
        label: 'Scales',
        description: 'Explicit frequency, magnitude and time scales.',
        value: { type: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    data: { type: 'object', category: 'Data', label: 'Data', authoring: instanceAuthoring },
    scales: { type: 'object', category: 'Data', label: 'Scales', authoring: instanceAuthoring },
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
      default: 120,
      authoring: instanceAuthoring,
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      default: 'Spectrogram',
      authoring: instanceAuthoring,
    },
  },
} as const satisfies ZoraComponentMeta;
