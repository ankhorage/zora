import { CONTENT_RAIL_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { CONTENT_RAIL_SPACING_VALUES } from './constants';

export const contentRailMeta = {
  name: 'ContentRail',
  category: 'pattern',
  description:
    'Native horizontal ScrollView: sized cards with controls, or intrinsic-width content with itemSize="content". The content mode has no snapping, controls, or visible-range events. Use ChipGroup wrap=false for a single scrolling row.',
  directManifestNode: true,
  allowedChildren: [...CONTENT_RAIL_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Content rail',
    icon: { name: 'albums-outline' },
    defaultProps: {
      accessibilityLabel: 'Content rail',
      direction: 'auto',
      gap: 'm',
      itemSize: 'responsive',
      motion: 'system',
      nextLabel: 'Next items',
      padding: 'm',
      peek: 32,
      previousLabel: 'Previous items',
      showControls: true,
    },
  },
  events: {
    controlPress: {
      label: 'Control press',
      eventType: 'contentRail.controlPress',
      description: 'Emitted after a previous or next control requests a target item.',
      payloadFields: [
        { label: 'Direction', path: 'direction', type: 'string' },
        { label: 'Target index', path: 'targetIndex', type: 'number' },
      ],
    },
    visibleRangeChange: {
      label: 'Visible range change',
      eventType: 'contentRail.visibleRangeChange',
      description: 'Emitted when the zero-based visible item range changes.',
      payloadFields: [
        { label: 'First visible index', path: 'firstVisibleIndex', type: 'number' },
        { label: 'Last visible index', path: 'lastVisibleIndex', type: 'number' },
        { label: 'Item count', path: 'itemCount', type: 'number' },
      ],
    },
  },
  slots: {
    children: {
      label: 'Rail items',
      allowedChildren: [...CONTENT_RAIL_ALLOWED_CHILDREN],
    },
  },
  props: {
    bounces: { category: 'Behavior', label: 'Bounce (iOS)', type: 'boolean' },
    showsScrollIndicator: { category: 'Style', label: 'Show scroll indicator', type: 'boolean' },
    itemSize: {
      type: 'enum',
      category: 'Layout',
      label: 'Item size',
      enum: ['compact', 'regular', 'wide', 'responsive', 'content'],
      default: 'responsive',
    },
    gap: {
      type: 'enum',
      category: 'Layout',
      label: 'Gap',
      enum: CONTENT_RAIL_SPACING_VALUES,
      default: 'm',
    },
    padding: {
      type: 'enum',
      category: 'Layout',
      label: 'Horizontal padding',
      enum: CONTENT_RAIL_SPACING_VALUES,
      default: 'm',
    },
    peek: {
      category: 'Layout',
      default: 32,
      label: 'Partial next item',
      type: 'number',
    },
    showControls: {
      category: 'Controls',
      default: true,
      label: 'Show controls',
      type: 'boolean',
    },
    direction: {
      type: 'enum',
      category: 'Layout',
      label: 'Reading direction',
      enum: ['auto', 'ltr', 'rtl'],
      default: 'auto',
    },
    motion: {
      type: 'enum',
      category: 'Accessibility',
      label: 'Motion',
      enum: ['system', 'animated', 'reduced'],
      default: 'system',
    },
    accessibilityLabel: {
      category: 'Accessibility',
      default: 'Content rail',
      label: 'Rail label',
      type: 'string',
    },
    previousLabel: {
      category: 'Accessibility',
      default: 'Previous items',
      label: 'Previous control label',
      type: 'string',
    },
    nextLabel: {
      category: 'Accessibility',
      default: 'Next items',
      label: 'Next control label',
      type: 'string',
    },
    onControlPress: {
      category: 'Events',
      label: 'Control press action',
      type: 'action',
    },
    onVisibleRangeChange: {
      category: 'Events',
      label: 'Visible range change action',
      type: 'action',
    },
  },
} as const satisfies ZoraComponentMeta;
