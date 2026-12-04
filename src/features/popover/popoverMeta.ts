import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const popoverMeta = {
  name: 'Popover',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description: 'Controlled anchored presentation with an ordinary manifest-content subtree.',
  blueprint: {
    label: 'Popover',
    defaultProps: { disabled: false, open: false, triggerLabel: 'Open popover' },
  },
  bindings: {
    props: {
      triggerLabel: {
        label: 'Trigger label',
        description: 'Label for the declarative popover trigger.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      open: {
        label: 'Open',
        description: 'Whether the popover is currently open.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      disabled: {
        label: 'Disabled',
        description: 'Whether the declarative trigger is disabled.',
        value: { type: 'boolean' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
    events: {
      openChange: {
        label: 'Open change',
        description: 'Runs when the popover requests a controlled open-state change.',
        payload: {
          eventType: 'popover.openChange',
          fields: [{ path: 'open', type: 'boolean', label: 'Open' }],
        },
      },
    },
  },
  events: {
    openChange: {
      label: 'Open change',
      eventType: 'popover.openChange',
      description: 'Emitted when the popover requests a controlled open-state change.',
      payloadFields: [{ path: 'open', type: 'boolean', label: 'Open' }],
    },
  },
  props: {
    triggerLabel: {
      type: 'string',
      category: 'Content',
      label: 'Trigger label',
      authoring: { authority: 'instance' },
    },
    open: {
      type: 'boolean',
      category: 'State',
      label: 'Open',
      default: false,
      authoring: { authority: 'instance' },
    },
    disabled: {
      type: 'boolean',
      category: 'State',
      label: 'Disabled',
      default: false,
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
