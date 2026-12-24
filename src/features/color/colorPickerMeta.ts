import { COLOR_HARMONY_CATALOG } from '@ankhorage/color-theory';

import { OPAQUE_HEX_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { zoraDefaultTheme } from '../theme/zoraDefaultTheme';

const INSTANCE_AUTHORING = { authority: 'instance' } as const;

const VALUE_CHANGE_FIELDS = [
  { label: 'Primary color', path: 'value.primaryColor', type: 'string' },
  { label: 'Harmony', path: 'value.harmony', type: 'string' },
  { label: 'Tone', path: 'value.tone', type: 'string' },
] as const;

const EVENTS = {
  valueChange: {
    label: 'Color change',
    eventType: 'colorPicker.valueChange',
    description: 'Emitted when the color, harmony or tone selection changes.',
    payloadFields: VALUE_CHANGE_FIELDS,
  },
  activeTabChange: {
    label: 'Presentation change',
    eventType: 'colorPicker.activeTabChange',
    description: 'Emitted when the Grid or Wheel presentation is requested.',
    payloadFields: [{ label: 'Presentation', path: 'value', type: 'string' }],
  },
  dismiss: {
    label: 'Dismiss',
    eventType: 'colorPicker.dismiss',
    description: 'Emitted when dismissal is requested. Binding it shows the close button.',
    payloadFields: [],
  },
  insufficientSpaceChange: {
    label: 'Insufficient space change',
    eventType: 'colorPicker.insufficientSpaceChange',
    description: 'Emitted when the host starts or stops being too small for the picker.',
    payloadFields: [{ label: 'Insufficient space', path: 'value', type: 'boolean' }],
  },
} as const satisfies ZoraComponentMeta['events'];

export const colorPickerMeta = {
  name: 'ColorPicker',
  category: 'component',
  description: 'Edits one opaque hex color with optional harmony and tone selections.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Color picker',
    defaultProps: { primaryColor: zoraDefaultTheme.primaryColor, tabs: ['grid', 'wheel'] },
  },
  events: EVENTS,
  bindings: {
    props: {
      primaryColor: {
        label: 'Primary color',
        description: 'Controlled opaque six-digit hex color (#RRGGBB).',
        value: { type: 'color', colorDomain: OPAQUE_HEX_COLOR_VALUE.colorDomain },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      harmony: {
        label: 'Harmony',
        description: 'Controlled color harmony identifier.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      tone: {
        label: 'Tone',
        description: 'Controlled tone identifier from the supplied tone catalog.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      tones: {
        label: 'Tone catalog',
        description: 'Owner-supplied tone catalog.',
        value: {
          type: 'array',
          itemType: 'object',
          fields: [
            { label: 'ID', path: '[].id', type: 'string' },
            { label: 'Accent', path: '[].accent', type: 'string' },
            { label: 'Target chroma', path: '[].accentTarget.chroma', type: 'number' },
            { label: 'Target lightness', path: '[].accentTarget.lightness', type: 'number' },
          ],
        },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      activeTab: {
        label: 'Active presentation',
        description: 'Controlled Grid or Wheel presentation.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: Object.fromEntries(
      Object.entries(EVENTS).map(([name, event]) => [
        name,
        {
          label: event.label,
          description: event.description,
          payload: { eventType: event.eventType, fields: event.payloadFields },
        },
      ]),
    ),
  },
  props: {
    primaryColor: {
      category: 'Content',
      label: 'Primary color (#RRGGBB)',
      ...OPAQUE_HEX_COLOR_VALUE,
      authoring: INSTANCE_AUTHORING,
    },
    harmony: {
      category: 'Content',
      label: 'Harmony',
      type: 'enum',
      enum: COLOR_HARMONY_CATALOG.map((entry) => entry.id),
      authoring: INSTANCE_AUTHORING,
    },
    tone: { category: 'Content', label: 'Tone', type: 'string', authoring: INSTANCE_AUTHORING },
    tones: {
      category: 'Content',
      label: 'Tone catalog',
      type: 'array',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', type: 'string' } },
        { key: 'accent', schema: { category: 'Content', type: 'string' } },
        { key: 'accentTarget', schema: { category: 'Content', type: 'object' } },
      ],
      authoring: INSTANCE_AUTHORING,
    },
    activeTab: {
      category: 'State',
      label: 'Active presentation',
      type: 'enum',
      enum: ['grid', 'wheel'],
      authoring: INSTANCE_AUTHORING,
    },
    tabs: {
      category: 'Behavior',
      label: 'Presentations',
      type: 'array',
      default: ['grid', 'wheel'],
      authoring: INSTANCE_AUTHORING,
    },
    hideTabListWhenSingle: {
      category: 'Behavior',
      label: 'Hide single tab',
      type: 'boolean',
      default: true,
      authoring: INSTANCE_AUTHORING,
    },
    width: {
      category: 'Layout',
      label: 'Width',
      type: 'number',
      default: 560,
      authoring: INSTANCE_AUTHORING,
    },
    height: { category: 'Layout', label: 'Height', type: 'number', authoring: INSTANCE_AUTHORING },
    infoLine: {
      category: 'Content',
      label: 'Info line',
      type: 'string',
      authoring: INSTANCE_AUTHORING,
    },
  },
} as const satisfies ZoraComponentMeta;
