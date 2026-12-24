import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { AVATAR_PROP_FIELDS } from '../avatar/constants/fields';

const AUTHOR_PROP_FIELDS = [
  { key: 'name', schema: { label: 'Name', type: 'string' } },
  { key: 'subtitle', schema: { label: 'Subtitle', type: 'string' } },
  { key: 'avatar', schema: { label: 'Avatar', type: 'object', fields: AVATAR_PROP_FIELDS } },
] as const;

export const postCardMeta = {
  name: 'PostCard',
  category: 'pattern',
  description:
    'Social/content post card with author identity, body, media, actions, and comment previews.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Post card',
    icon: { name: 'chatbubble-ellipses-outline' },
    defaultProps: {
      author: {
        name: 'Ada Lovelace',
        subtitle: '@ada · 2h',
        avatar: {
          name: 'Ada Lovelace',
        },
      },
      text: 'Share an update, image, or announcement with a reusable ZORA PostCard.',
    },
  },
  slots: {
    media: {
      label: 'Media',
      allowedChildren: ['Image', 'Video'],
    },
  },
  props: {
    author: {
      type: 'object',
      category: 'Content',
      label: 'Author',
      fields: AUTHOR_PROP_FIELDS,
    },
    text: {
      category: 'Content',
      label: 'Text',
      type: 'string',
    },
    comments: {
      type: 'array',
      category: 'Content',
      label: 'Comments',
      itemSchema: [
        { key: 'id', schema: { category: 'Identity', label: 'Id', type: 'string' } },
        { key: 'text', schema: { category: 'Content', label: 'Text', type: 'string' } },
        { key: 'meta', schema: { category: 'Content', label: 'Meta', type: 'string' } },
        {
          key: 'author',
          schema: {
            category: 'Content',
            label: 'Author',
            type: 'object',
            fields: AUTHOR_PROP_FIELDS,
          },
        },
      ],
    },
    contentOrder: {
      type: 'enum',
      category: 'Layout',
      label: 'Content order',
      enum: ['textFirst', 'mediaFirst'],
      default: 'textFirst',
    },
    compact: {
      category: 'Layout',
      default: false,
      label: 'Compact',
      type: 'boolean',
    },
    tone: {
      type: 'enum',
      category: 'Style',
      label: 'Tone',
      enum: ['default', 'subtle', 'outline'],
      default: 'default',
    },
  },
} as const satisfies ZoraComponentMeta;
