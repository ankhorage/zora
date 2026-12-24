import { CONTAINER_ALLOWED_CHILDREN, PAINT_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const modalMeta = {
  name: 'Modal',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description: 'React Native modal presentation without ZORA-owned overlay chrome.',
  blueprint: {
    label: 'Modal',
    defaultProps: { visible: false },
  },
  bindings: {
    props: {
      visible: {
        label: 'Visible',
        description: 'Whether the modal is currently visible.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      requestClose: {
        label: 'Request close',
        description: 'Runs when the platform asks the owner to close the modal.',
        payload: { eventType: 'modal.requestClose', fields: [] },
      },
      show: {
        label: 'Show',
        description: 'Runs after the modal is shown where the platform supports it.',
        payload: { eventType: 'modal.show', fields: [] },
      },
      dismiss: {
        label: 'Dismiss',
        description: 'Runs after the modal is dismissed where the platform supports it.',
        payload: { eventType: 'modal.dismiss', fields: [] },
      },
      orientationChange: {
        label: 'Orientation change',
        description: 'Runs on iOS when the modal orientation changes.',
        payload: {
          eventType: 'modal.orientationChange',
          fields: [{ label: 'Orientation', path: 'orientation', type: 'string' }],
        },
      },
    },
  },
  events: {
    requestClose: { label: 'Request close', eventType: 'modal.requestClose', payloadFields: [] },
    show: { label: 'Show', eventType: 'modal.show', payloadFields: [] },
    dismiss: { label: 'Dismiss', eventType: 'modal.dismiss', payloadFields: [] },
    orientationChange: {
      label: 'Orientation change',
      eventType: 'modal.orientationChange',
      payloadFields: [{ label: 'Orientation', path: 'orientation', type: 'string' }],
    },
  },
  slots: {
    children: { label: 'Content', allowedChildren: [...CONTAINER_ALLOWED_CHILDREN] },
  },
  props: {
    visible: { category: 'State', default: false, label: 'Visible', type: 'boolean' },
    transparent: {
      category: 'Presentation',
      default: false,
      label: 'Transparent',
      type: 'boolean',
    },
    animationType: {
      type: 'enum',
      category: 'Presentation',
      label: 'Animation',
      enum: ['none', 'slide', 'fade'],
      default: 'none',
    },
    presentationStyle: {
      type: 'enum',
      category: 'iOS presentation',
      label: 'Presentation style',
      enum: ['fullScreen', 'pageSheet', 'formSheet', 'overFullScreen', 'overCurrentContext'],
    },
    allowSwipeDismissal: {
      category: 'iOS presentation',
      default: false,
      label: 'Allow swipe dismissal',
      type: 'boolean',
    },
    supportedOrientations: {
      category: 'iOS presentation',
      label: 'Supported orientations',
      type: 'array',
    },
    hardwareAccelerated: {
      category: 'Android presentation',
      default: false,
      label: 'Hardware accelerated',
      type: 'boolean',
    },
    statusBarTranslucent: {
      category: 'Android presentation',
      default: false,
      label: 'Status bar translucent',
      type: 'boolean',
    },
    navigationBarTranslucent: {
      category: 'Android presentation',
      default: false,
      label: 'Navigation bar translucent',
      type: 'boolean',
    },
    backdropColor: { category: 'Presentation', label: 'Backdrop color', ...PAINT_COLOR_VALUE },
  },
} as const satisfies ZoraComponentMeta;
