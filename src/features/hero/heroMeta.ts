import { ROLE_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

const HERO_ACTION_FIELDS = [
  { key: 'label', required: true, schema: { label: 'Label', type: 'string' } },
  { key: 'color', schema: { label: 'Color', ...ROLE_COLOR_VALUE } },
  { key: 'disabled', schema: { label: 'Disabled', type: 'boolean' } },
  {
    key: 'variant',
    schema: { label: 'Variant', type: 'enum', enum: ['solid', 'outline', 'ghost', 'soft'] },
  },
] as const;

export const heroMeta = {
  name: 'Hero',
  category: 'pattern',
  description: 'Landing-page and section hero with title copy, actions, and optional media.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Hero',
    icon: { name: 'sparkles-outline' },
    defaultProps: {
      align: 'start',
      description: 'Use a responsive hero pattern with strong defaults and structured actions.',
      eyebrow: 'New release',
      layout: 'split',
      title: 'Build product screens faster',
      tone: 'subtle',
    },
  },
  i18n: {
    fields: [
      { defaultTextProp: 'eyebrow', keyProp: 'eyebrowI18nKey' },
      { defaultTextProp: 'title', keyProp: 'titleI18nKey' },
      { defaultTextProp: 'description', keyProp: 'descriptionI18nKey' },
    ],
  },
  slots: {
    media: {
      label: 'Media',
      allowedChildren: ['Image', 'Card', 'MetricCard', 'MediaCard'],
    },
    footer: {
      label: 'Footer',
      allowedChildren: ['Badge', 'Text', 'AvatarGroup'],
    },
  },
  props: {
    eyebrow: {
      category: 'Content',
      default: 'New release',
      label: 'Eyebrow',
      type: 'string',
    },
    title: {
      category: 'Content',
      default: 'Build product screens faster',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Use a responsive hero pattern with strong defaults and structured actions.',
      label: 'Description',
      type: 'string',
    },
    align: {
      type: 'enum',
      category: 'Layout',
      label: 'Alignment',
      enum: ['start', 'center'],
      default: 'start',
    },
    layout: {
      type: 'enum',
      category: 'Layout',
      label: 'Layout',
      enum: ['stack', 'split', 'mediaFirst'],
      default: 'split',
    },
    tone: {
      type: 'enum',
      category: 'Appearance',
      label: 'Tone',
      enum: ['default', 'subtle', 'outline'],
      default: 'subtle',
    },
    compact: {
      category: 'Layout',
      default: false,
      label: 'Compact',
      type: 'boolean',
    },
    primaryAction: {
      category: 'Actions',
      label: 'Primary action',
      type: 'action',
      fields: HERO_ACTION_FIELDS,
    },
    secondaryAction: {
      category: 'Actions',
      label: 'Secondary action',
      type: 'action',
      fields: HERO_ACTION_FIELDS,
    },
  },
} as const satisfies ZoraComponentMeta;
