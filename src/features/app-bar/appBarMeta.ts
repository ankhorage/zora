import { INVERTED_POLARITY_PROP } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

const APP_BAR_ACTIONABLE_CHILDREN = [
  'ActionGroup',
  'Button',
  'CallToActionButton',
  'IconButton',
  'PaletteIconButton',
] as const;

export const appBarMeta = {
  name: 'AppBar',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  description:
    'Application header chrome with declarative branding, workspace, search, and action regions.',
  blueprint: { label: 'Application header' },
  slots: {
    leading: { label: 'Leading action', allowedChildren: APP_BAR_ACTIONABLE_CHILDREN },
    branding: { label: 'Branding', allowedChildren: ['Heading', 'Icon', 'Image', 'Text'] },
    workspace: { label: 'Workspace selection', allowedChildren: ['Select'] },
    search: { label: 'Search', allowedChildren: ['SearchInput'] },
    actions: {
      label: 'Actions',
      allowedChildren: APP_BAR_ACTIONABLE_CHILDREN,
    },
  },
  props: {
    inverted: INVERTED_POLARITY_PROP,
    divider: { category: 'Layout', default: true, label: 'Show divider', type: 'boolean' },
    safeAreaTop: {
      category: 'Layout',
      default: true,
      label: 'Respect top safe area',
      type: 'boolean',
    },
    subtitle: { category: 'Content', label: 'Subtitle', type: 'string' },
    title: { category: 'Content', label: 'Title', type: 'string' },
  },
} as const satisfies ZoraComponentMeta;
