import type { ZoraComponentMeta } from '../../../types/authoring';
import { ZORA_COLORS } from '../../theme/colorModel';

const themeAuthoring = {
  allowInstanceOverride: true,
  authority: 'theme',
  scope: 'component',
} as const;

export const radioMeta = {
  name: 'Radio',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Radio', defaultProps: { checked: false, label: 'Option' } },
  props: {
    label: { category: 'Content', label: 'Label', type: 'string' },
    checked: { category: 'State', default: false, label: 'Checked', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;

export const radioGroupMeta = {
  name: 'RadioGroup',
  category: 'component',
  description:
    'Single-choice group with inline or card presentation while preserving radio semantics.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Radio button group',
    defaultProps: {
      defaultValue: 'option-b',
      options: [
        { description: 'Supporting detail', label: 'First option', value: 'option-a' },
        { description: 'Supporting detail', label: 'Second option', value: 'option-b' },
        { description: 'Supporting detail', label: 'Third option', value: 'option-c' },
      ],
      orientation: 'vertical',
      presentation: 'card',
      invalid: false,
      readOnly: false,
      disabled: false,
    },
  },
  bindings: {
    props: {
      value: {
        label: 'Value',
        description: 'Currently selected option value.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      disabled: {
        label: 'Disabled',
        description: 'Whether the complete radio group is disabled.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      valueChange: {
        label: 'Value change',
        description: 'Runs when the selected radio value changes.',
        payload: {
          eventType: 'radioGroup.valueChange',
          fields: [{ label: 'Value', path: 'value', type: 'string' }],
        },
      },
    },
  },
  events: {
    valueChange: {
      label: 'Value change',
      eventType: 'radioGroup.valueChange',
      description: 'Emitted when the selected radio value changes.',
      payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
    },
  },
  props: {
    defaultValue: {
      type: 'string',
      category: 'State',
      label: 'Initial value',
      authoring: { authority: 'instance' },
    },
    value: {
      type: 'string',
      category: 'State',
      label: 'Value',
      authoring: { authority: 'instance' },
    },
    options: {
      type: 'array',
      category: 'Content',
      label: 'Options',
      itemSchema: [
        {
          key: 'value',
          schema: {
            category: 'Content',
            label: 'Value',
            type: 'string',
          },
        },
        {
          key: 'label',
          schema: {
            category: 'Content',
            label: 'Label',
            type: 'string',
          },
        },
        {
          key: 'description',
          schema: {
            category: 'Content',
            label: 'Description',
            type: 'string',
          },
        },
        {
          key: 'iconSource',
          schema: { type: 'media', category: 'Content', label: 'Icon', mediaKinds: ['image'] },
        },
        {
          key: 'disabled',
          schema: {
            category: 'State',
            default: false,
            label: 'Disabled',
            type: 'boolean',
          },
        },
      ],
      authoring: { authority: 'instance' },
    },
    orientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Orientation',
      enum: ['horizontal', 'vertical'],
      default: 'vertical',
      authoring: { authority: 'instance' },
    },
    gap: {
      type: 'enum',
      category: 'Layout',
      label: 'Gap',
      enum: ['xs', 's', 'm', 'l'],
      authoring: themeAuthoring,
    },
    presentation: {
      type: 'enum',
      category: 'Style',
      label: 'Presentation',
      enum: ['inline', 'card'],
      default: 'inline',
      authoring: { authority: 'instance' },
    },
    contentOrientation: {
      type: 'enum',
      category: 'Layout',
      label: 'Option content orientation',
      enum: ['horizontal', 'vertical'],
      default: 'horizontal',
      authoring: { authority: 'instance' },
    },
    columns: {
      type: 'enum',
      category: 'Layout',
      label: 'Option columns',
      enum: [1, 2, 3, 4],
      authoring: { authority: 'instance' },
    },
    color: {
      type: 'enum',
      category: 'Style',
      label: 'Color',
      enum: [...ZORA_COLORS],
      authoring: themeAuthoring,
    },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
      authoring: themeAuthoring,
    },
    invalid: {
      type: 'boolean',
      category: 'State',
      label: 'Invalid',
      default: false,
      authoring: { authority: 'instance' },
    },
    readOnly: {
      type: 'boolean',
      category: 'State',
      label: 'Read only',
      default: false,
      authoring: { authority: 'instance' },
    },
    disabled: {
      type: 'boolean',
      category: 'State',
      label: 'Disabled',
      default: false,
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
