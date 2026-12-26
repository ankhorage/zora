import { CONTAINER_ALLOWED_CHILDREN, PAINT_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const carouselMeta = {
  name: 'Carousel',
  category: 'pattern',
  description:
    'Presents keyed UiNode slides with controlled arrows, indicators, and horizontal swipe navigation.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Carousel',
    icon: { name: 'images-outline' },
    defaultProps: {
      autoPlay: true,
      intervalMs: 6000,
      loop: true,
      showArrows: true,
      showIndicators: false,
      showProgress: true,
      transition: 'fade',
    },
  },
  events: {
    indexChange: {
      label: 'Selection change',
      eventType: 'carousel.indexChange',
      description:
        'Emitted when an arrow, indicator, or horizontal swipe selects a zero-based slide index.',
      payloadFields: [{ label: 'Index', path: 'value', type: 'number' }],
    },
  },
  slots: {
    children: {
      label: 'Slides',
      allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
    },
  },
  props: {
    index: { category: 'Selection', label: 'Selected index', type: 'number' },
    defaultIndex: { category: 'Selection', label: 'Initial index', type: 'number' },
    presentation: {
      category: 'Layout',
      default: 'slide',
      enum: ['slide', 'card-pile'],
      label: 'Presentation',
      type: 'enum',
    },
    autoPlay: { category: 'Behavior', default: true, label: 'Autoplay', type: 'boolean' },
    paused: { category: 'Behavior', label: 'Paused', type: 'boolean' },
    loop: { category: 'Behavior', default: true, label: 'Loop', type: 'boolean' },
    intervalMs: { category: 'Behavior', default: 6000, label: 'Interval (ms)', type: 'number' },
    transition: {
      category: 'Motion',
      default: 'fade',
      enum: ['fade', 'none', 'slide'],
      label: 'Transition',
      type: 'enum',
    },
    reducedMotion: { category: 'Accessibility', label: 'Reduced motion', type: 'boolean' },
    showArrows: { category: 'Controls', default: true, label: 'Show arrows', type: 'boolean' },
    showIndicators: {
      category: 'Controls',
      default: false,
      label: 'Show indicators',
      type: 'boolean',
    },
    showProgress: { category: 'Controls', default: true, label: 'Show progress', type: 'boolean' },
    activeIndicatorColor: {
      category: 'Style',
      label: 'Active indicator color',
      ...PAINT_COLOR_VALUE,
    },
    inactiveIndicatorColor: {
      category: 'Style',
      label: 'Inactive indicator color',
      ...PAINT_COLOR_VALUE,
    },
    controlColor: { category: 'Style', label: 'Control color', ...PAINT_COLOR_VALUE },
    controlBackgroundColor: {
      category: 'Style',
      label: 'Control background color',
      ...PAINT_COLOR_VALUE,
    },
    progressIndicatorColor: { category: 'Style', label: 'Progress color', ...PAINT_COLOR_VALUE },
    progressTrackColor: { category: 'Style', label: 'Progress track color', ...PAINT_COLOR_VALUE },
    previousLabel: {
      category: 'Accessibility',
      default: 'Previous slide',
      label: 'Previous control label',
      type: 'string',
    },
    nextLabel: {
      category: 'Accessibility',
      default: 'Next slide',
      label: 'Next control label',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;
