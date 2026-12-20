import type { ZoraComponentMeta } from '../../types/authoring';

/** Serializable LineChart metadata for the canonical manifest authoring registry. */
export const lineChartMeta = {
  name: 'LineChart',
  category: 'component',
  description:
    'Displays serializable numeric or time-series observations as a line with optional area fill.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Line chart', defaultProps: { data: [] } },
  bindings: {
    props: {
      data: {
        acceptsFallback: true,
        acceptsTransforms: true,
        value: { itemType: 'object', type: 'array' },
      },
    },
  },
  props: {
    data: {
      type: 'array',
      category: 'Data',
      label: 'Observations',
      authoring: { authority: 'instance' },
    },
    area: {
      type: 'boolean',
      category: 'Presentation',
      label: 'Fill area',
      default: false,
      authoring: { authority: 'instance' },
    },
    xAxisLabel: {
      type: 'string',
      category: 'Labels',
      label: 'X axis label',
      authoring: { authority: 'instance' },
    },
    yAxisLabel: {
      type: 'string',
      category: 'Labels',
      label: 'Y axis label',
      authoring: { authority: 'instance' },
    },
    height: {
      type: 'number',
      category: 'Layout',
      label: 'Height',
      authoring: { authority: 'instance' },
    },
    width: {
      type: 'number',
      category: 'Layout',
      label: 'Width',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
