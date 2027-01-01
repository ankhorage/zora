import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const popoverMeta = {
  name: 'Popover',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description:
    'Controlled overlay with a text or icon trigger and one manifest-content subtree. The responsive presentation uses the bottom sheet on compact widths. The inline presentation renders the content in place on wider widths, without a trigger, and uses the same bottom sheet on compact ones. Both need the ZoraProvider bottom sheet capability.',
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
          fields: [{ label: 'Open', path: 'open', type: 'boolean' }],
        },
      },
    },
  },
  events: {
    openChange: {
      label: 'Open change',
      eventType: 'popover.openChange',
      description: 'Emitted when the popover requests a controlled open-state change.',
      payloadFields: [{ label: 'Open', path: 'open', type: 'boolean' }],
    },
  },
  props: {
    triggerLabel: {
      type: 'string',
      category: 'Content',
      label: 'Trigger label',
      authoring: { authority: 'instance' },
    },
    triggerIcon: {
      type: 'object',
      category: 'Content',
      label: 'Trigger icon',
      authoring: { authority: 'instance' },
    },
    presentation: {
      type: 'enum',
      category: 'Layout',
      label: 'Presentation',
      enum: ['anchored', 'responsive', 'inline'],
      default: 'anchored',
      authoring: { authority: 'instance' },
    },
    triggerVariant: {
      type: 'enum',
      category: 'Style',
      label: 'Trigger variant',
      enum: ['solid', 'outline', 'ghost', 'soft'],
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
