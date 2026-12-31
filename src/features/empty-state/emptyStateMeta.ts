import { ROLE_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

const EMPTY_STATE_ACTION_FIELDS = [
  { key: 'label', required: true, schema: { label: 'Label', type: 'string' } },
  { key: 'color', schema: { label: 'Color', ...ROLE_COLOR_VALUE } },
  {
    key: 'variant',
    schema: { label: 'Variant', type: 'enum', enum: ['solid', 'outline', 'ghost', 'soft'] },
  },
] as const;

export const emptyStateMeta = {
  name: 'EmptyState',
  category: 'pattern',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Empty state',
    defaultProps: {
      description: 'Try adding your first item.',
      title: 'Nothing here yet',
    },
  },
  props: {
    title: {
      category: 'Content',
      default: 'Nothing here yet',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Try adding your first item.',
      label: 'Description',
      type: 'string',
    },
    eyebrow: {
      category: 'Content',
      label: 'Eyebrow',
      type: 'string',
    },
    icon: {
      category: 'Content',
      label: 'Icon',
      type: 'object',
    },
    variant: {
      category: 'Style',
      default: 'surface',
      label: 'Variant',
      type: 'enum',
      enum: ['surface', 'inline'],
    },
    align: {
      category: 'Layout',
      default: 'start',
      label: 'Alignment',
      type: 'enum',
      enum: ['start', 'center'],
    },
    color: {
      category: 'Style',
      label: 'Status color',
      ...ROLE_COLOR_VALUE,
    },
    primaryAction: {
      category: 'Actions',
      label: 'Primary action',
      type: 'action',
      fields: EMPTY_STATE_ACTION_FIELDS,
    },
    secondaryAction: {
      category: 'Actions',
      label: 'Secondary action',
      type: 'action',
      fields: EMPTY_STATE_ACTION_FIELDS,
    },
  },
} as const satisfies ZoraComponentMeta;
