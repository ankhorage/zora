import type { ZoraComponentMeta } from '../../types/authoring';

export const skeletonMeta = {
  name: 'Skeleton',
  category: 'component',
  description: 'Generic visual placeholder for a loading content region.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Skeleton',
    defaultProps: { height: 16, radius: 'm' },
  },
  props: {
    width: { category: 'Layout', label: 'Width', type: 'number' },
    height: { category: 'Layout', default: 16, label: 'Height', type: 'number' },
    radius: { category: 'Appearance', default: 'm', label: 'Radius', type: 'radius' },
  },
} as const satisfies ZoraComponentMeta;

export const skeletonTextMeta = {
  name: 'SkeletonText',
  category: 'component',
  description: 'Multi-line placeholder for loading text content.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Skeleton text',
    defaultProps: { gap: 'xs', lineHeight: 12, lines: 3 },
  },
  props: {
    lines: { category: 'Content', default: 3, label: 'Lines', type: 'number' },
    lineHeight: { category: 'Layout', default: 12, label: 'Line height', type: 'number' },
    gap: { category: 'Spacing', default: 'xs', label: 'Gap', type: 'spacing' },
    width: { category: 'Layout', label: 'Width', type: 'number' },
    lastLineWidth: { category: 'Layout', label: 'Last line width', type: 'number' },
  },
} as const satisfies ZoraComponentMeta;

export const skeletonCardMeta = {
  name: 'SkeletonCard',
  category: 'component',
  description: 'Card-shaped placeholder for loading media, copy, and actions.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Skeleton card',
    defaultProps: { actions: false, compact: false, lines: 3, media: false },
  },
  props: {
    media: { category: 'Content', default: false, label: 'Media', type: 'boolean' },
    actions: { category: 'Content', default: false, label: 'Actions', type: 'boolean' },
    lines: { category: 'Content', default: 3, label: 'Lines', type: 'number' },
    compact: { category: 'Layout', default: false, label: 'Compact', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;

export const skeletonListMeta = {
  name: 'SkeletonList',
  category: 'component',
  description: 'List-shaped placeholder for loading rows with optional leading content.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Skeleton list',
    defaultProps: {
      avatar: false,
      compact: false,
      lines: 2,
      media: false,
      rows: 5,
      variant: 'divider',
    },
  },
  props: {
    rows: { category: 'Content', default: 5, label: 'Rows', type: 'number' },
    avatar: { category: 'Content', default: false, label: 'Avatar', type: 'boolean' },
    media: { category: 'Content', default: false, label: 'Media', type: 'boolean' },
    lines: { category: 'Content', default: 2, label: 'Lines', type: 'number' },
    variant: {
      type: 'enum',
      category: 'Appearance',
      label: 'Variant',
      enum: ['divider', 'card'],
      default: 'divider',
    },
    compact: { category: 'Layout', default: false, label: 'Compact', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
