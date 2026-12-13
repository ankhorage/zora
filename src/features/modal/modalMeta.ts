import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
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
          fields: [{ path: 'orientation', type: 'string', label: 'Orientation' }],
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
      payloadFields: [{ path: 'orientation', type: 'string', label: 'Orientation' }],
    },
  },
  slots: {
    children: { label: 'Content', allowedChildren: [...CONTAINER_ALLOWED_CHILDREN] },
  },
  props: {
    visible: { type: 'boolean', category: 'State', label: 'Visible', default: false },
    transparent: {
      type: 'boolean',
      category: 'Presentation',
      label: 'Transparent',
      default: false,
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
      type: 'boolean',
      category: 'iOS presentation',
      label: 'Allow swipe dismissal',
      default: false,
    },
    supportedOrientations: {
      type: 'array',
      category: 'iOS presentation',
      label: 'Supported orientations',
    },
    hardwareAccelerated: {
      type: 'boolean',
      category: 'Android presentation',
      label: 'Hardware accelerated',
      default: false,
    },
    statusBarTranslucent: {
      type: 'boolean',
      category: 'Android presentation',
      label: 'Status bar translucent',
      default: false,
    },
    navigationBarTranslucent: {
      type: 'boolean',
      category: 'Android presentation',
      label: 'Navigation bar translucent',
      default: false,
    },
    backdropColor: { type: 'string', category: 'Presentation', label: 'Backdrop color' },
  },
} as const satisfies ZoraComponentMeta;
