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
  bindings: {
    props: {
      showBack: {
        label: 'Show back',
        description: 'Whether the host navigation can go back.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      searchExpanded: {
        label: 'Search expanded',
        description: 'Whether the compact search is expanded.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      back: {
        label: 'Back',
        description: 'Runs when the back action is pressed.',
        payload: { eventType: 'appBar.back', fields: [] },
      },
      searchExpandedChange: {
        label: 'Search expanded change',
        description: 'Runs when the compact search opens or closes.',
        payload: {
          eventType: 'appBar.searchExpandedChange',
          fields: [{ label: 'Value', path: 'value', type: 'boolean' }],
        },
      },
    },
  },
  events: {
    back: { label: 'Back', eventType: 'appBar.back', payloadFields: [] },
    searchExpandedChange: {
      label: 'Search expanded change',
      eventType: 'appBar.searchExpandedChange',
      payloadFields: [{ label: 'Value', path: 'value', type: 'boolean' }],
    },
  },
  slots: {
    leading: { label: 'Leading action', allowedChildren: APP_BAR_ACTIONABLE_CHILDREN },
    branding: { label: 'Branding', allowedChildren: ['Heading', 'Icon', 'Image', 'Text'] },
    workspace: { label: 'Workspace selection', allowedChildren: ['Select'] },
    search: { label: 'Search', allowedChildren: ['SearchInput'] },
    actions: {
      label: 'Actions',
      allowedChildren: [...APP_BAR_ACTIONABLE_CHILDREN, 'Popover'],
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
    showBack: { category: 'Behavior', default: false, label: 'Show back', type: 'boolean' },
    backLabel: { category: 'Content', default: 'Back', label: 'Back label', type: 'string' },
    searchExpanded: { category: 'State', label: 'Search expanded', type: 'boolean' },
    searchLabel: { category: 'Content', default: 'Search', label: 'Search label', type: 'string' },
    searchDismissLabel: {
      category: 'Content',
      default: 'Close search',
      label: 'Close search label',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
