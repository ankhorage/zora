import { COMPONENT_THEME_AUTHORING, ROLE_COLOR_VALUE } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const linkMeta = {
  name: 'Link',
  category: 'component',
  description: 'A semantic link for app-owned routes, external URLs, and downloads.',
  directManifestNode: true,
  allowedChildren: [],
  slots: {
    leading: { label: 'Leading visual', allowedChildren: ['FontGlyph', 'Icon', 'Image'] },
    trailing: { label: 'Trailing visual', allowedChildren: ['FontGlyph', 'Icon', 'Image'] },
  },
  blueprint: { label: 'Link', defaultProps: { children: 'Link', href: '/' } },
  events: {
    press: {
      label: 'Press',
      eventType: 'link.press',
      description: 'Requests the host to handle link navigation.',
      payloadFields: [
        { label: 'URL', path: 'href', type: 'string' },
        { label: 'Target', path: 'target', type: 'string' },
        { label: 'Download', path: 'download', type: 'boolean' },
        { label: 'Download filename', path: 'downloadFilename', type: 'string' },
      ],
    },
  },
  bindings: {
    props: {
      downloadFilename: {
        label: 'Download filename',
        description: 'Optional filename suggested to the browser for a download.',
        value: { type: 'string' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    children: {
      type: 'string',
      category: 'Content',
      label: 'Label',
      default: 'Link',
      authoring: { authority: 'instance' },
    },
    href: {
      type: 'string',
      category: 'Navigation',
      label: 'URL',
      default: '/',
      authoring: { authority: 'instance' },
    },
    target: {
      type: 'enum',
      category: 'Navigation',
      label: 'Target',
      enum: ['_self', '_blank', '_parent'],
      default: '_self',
      authoring: { authority: 'instance' },
    },
    download: {
      type: 'boolean',
      category: 'Navigation',
      label: 'Download',
      default: false,
      authoring: { authority: 'instance' },
    },
    downloadFilename: {
      type: 'string',
      category: 'Navigation',
      label: 'Download filename',
      authoring: { authority: 'instance' },
    },
    disabled: {
      type: 'boolean',
      category: 'State',
      label: 'Disabled',
      default: false,
      authoring: { authority: 'instance' },
    },
    variant: {
      type: 'enum',
      category: 'Typography',
      label: 'Variant',
      enum: ['body', 'lead', 'bodySmall', 'caption', 'label', 'eyebrow', 'code'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
    color: {
      ...ROLE_COLOR_VALUE,
      category: 'Style',
      label: 'Color',
      authoring: COMPONENT_THEME_AUTHORING,
    },
    weight: {
      type: 'enum',
      category: 'Typography',
      label: 'Weight',
      enum: ['regular', 'medium', 'semiBold', 'bold'],
      authoring: COMPONENT_THEME_AUTHORING,
    },
  },
} as const satisfies ZoraComponentMeta;
