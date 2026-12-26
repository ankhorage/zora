import { ROLE_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const progressBarMeta = {
  name: 'ProgressBar',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'ProgressBar',
    defaultProps: {
      color: 'primary',
      labelPlacement: 'inside',
      max: 100,
      size: 'm',
      value: 50,
    },
  },
  props: {
    value: {
      category: 'State',
      default: 50,
      label: 'Value',
      type: 'number',
    },
    max: {
      category: 'State',
      default: 100,
      label: 'Max',
      type: 'number',
    },
    color: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Color',
      default: 'primary',
    },
    label: {
      category: 'Content',
      label: 'Label',
      type: 'string',
    },
    trackColor: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Track color',
    },
    animated: {
      category: 'State',
      default: false,
      label: 'Animated',
      type: 'boolean',
    },
    labelPlacement: {
      type: 'enum',
      category: 'Layout',
      label: 'Label placement',
      enum: ['inside'],
      default: 'inside',
    },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
      default: 'm',
    },
  },
} as const satisfies ZoraComponentMeta;

const instanceAuthoring = { authority: 'instance' } as const;

export const progressRingMeta = {
  name: 'ProgressRing',
  category: 'component',
  description: 'Displays circular determinate progress with optional center value and label text.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Progress ring',
    defaultProps: {
      accessibilityLabel: 'Progress',
      accessibilityValueText: '68% complete',
      centerLabel: 'Complete',
      centerValue: '68%',
      color: 'primary',
      max: 100,
      size: 120,
      thickness: 10,
      trackColor: 'neutral',
      value: 68,
    },
  },
  props: {
    value: {
      type: 'number',
      category: 'State',
      label: 'Value',
      default: 68,
      authoring: instanceAuthoring,
    },
    max: {
      type: 'number',
      category: 'State',
      label: 'Maximum',
      default: 100,
      authoring: instanceAuthoring,
    },
    centerValue: {
      type: 'string',
      category: 'Content',
      label: 'Center value',
      default: '68%',
      authoring: instanceAuthoring,
    },
    centerLabel: {
      type: 'string',
      category: 'Content',
      label: 'Center label',
      default: 'Complete',
      authoring: instanceAuthoring,
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      default: 'Progress',
      authoring: instanceAuthoring,
    },
    accessibilityValueText: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility value text',
      default: '68% complete',
      authoring: instanceAuthoring,
    },
    color: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Progress color',
      default: 'primary',
      authoring: instanceAuthoring,
    },
    gradient: {
      type: 'object',
      category: 'Style',
      label: 'Progress gradient',
      fields: [
        {
          key: 'colors',
          required: true,
          schema: { type: 'array', label: 'Colors', elementSchema: ROLE_COLOR_VALUE },
        },
        {
          key: 'locations',
          schema: { type: 'array', label: 'Locations', elementSchema: { type: 'number' } },
        },
      ],
      authoring: instanceAuthoring,
    },
    trackColor: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Track color',
      default: 'neutral',
      authoring: instanceAuthoring,
    },
    size: {
      type: 'number',
      category: 'Layout',
      label: 'Diameter',
      default: 120,
      authoring: instanceAuthoring,
    },
    thickness: {
      type: 'number',
      category: 'Style',
      label: 'Thickness',
      default: 10,
      authoring: instanceAuthoring,
    },
  },
} as const satisfies ZoraComponentMeta;
