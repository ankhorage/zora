import type { ZoraComponentMeta } from '../../types/authoring';

export const richTextMeta = {
  name: 'RichText',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  description:
    'Portable normalized HTML rendered read-only or edited with the supported cross-platform WYSIWYG editor.',
  blueprint: {
    label: 'Rich text',
    defaultProps: { html: '<p>Rich text</p>', editable: false },
  },
  events: {
    changeHtml: {
      label: 'HTML change',
      eventType: 'richText.changeHtml',
      description: 'Emitted when the editor produces normalized HTML.',
      payloadFields: [{ path: 'html', type: 'string', label: 'HTML' }],
    },
    linkPress: {
      label: 'Link press',
      eventType: 'richText.linkPress',
      description: 'Requests host-owned navigation for a rich-text link.',
      payloadFields: [{ path: 'url', type: 'string', label: 'URL' }],
    },
  },
  props: {
    html: {
      type: 'string',
      category: 'Content',
      label: 'HTML',
      default: '<p>Rich text</p>',
      authoring: { authority: 'instance' },
    },
    editable: {
      type: 'boolean',
      category: 'State',
      label: 'Editable',
      default: false,
      authoring: { authority: 'instance' },
    },
    placeholder: {
      type: 'string',
      category: 'Content',
      label: 'Placeholder',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
