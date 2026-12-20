import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { avatarMeta } from '../avatar/avatarMeta';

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
      itemSchema: [
        {
          key: 'name',
          schema: {
            category: 'Content',
            label: 'Name',
            type: 'string',
          },
        },
        {
          key: 'subtitle',
          schema: {
            category: 'Content',
            label: 'Subtitle',
            type: 'string',
          },
        },
        {
          key: 'avatar',
          schema: {
            type: 'object',
            category: 'Content',
            label: 'Avatar',
            itemSchema: Object.entries(avatarMeta.props).map(([key, schema]) => ({ key, schema })),
          },
        },
      ],
    },
    text: {
      category: 'Content',
      label: 'Text',
      type: 'string',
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
