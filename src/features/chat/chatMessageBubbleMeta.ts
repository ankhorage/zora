import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { AVATAR_PROP_FIELDS } from '../avatar/constants/fields';

export const chatMessageBubbleMeta = {
  name: 'ChatMessageBubble',
  category: 'pattern',
  description:
    'Chat/message bubble with direction, author, text, meta, and delivery status presentation.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: {
    label: 'Message bubble',
    icon: { name: 'chatbubble-outline' },
    defaultProps: {
      direction: 'incoming',
      text: 'Can you review the latest message pattern?',
      timestamp: '10:41',
    },
  },
  props: {
    direction: {
      type: 'enum',
      category: 'Content',
      label: 'Direction',
      enum: ['incoming', 'outgoing', 'system'],
      default: 'incoming',
    },
    author: {
      category: 'Content',
      label: 'Author',
      type: 'object',
      fields: [
        { key: 'name', schema: { label: 'Name', type: 'string' } },
        { key: 'avatar', schema: { label: 'Avatar', type: 'object', fields: AVATAR_PROP_FIELDS } },
      ],
    },
    text: {
      category: 'Content',
      label: 'Text',
      type: 'string',
    },
    timestamp: {
      category: 'Content',
      label: 'Timestamp',
      type: 'string',
    },
    meta: {
      category: 'Content',
      label: 'Meta',
      type: 'string',
    },
    status: {
      type: 'enum',
      category: 'Content',
      label: 'Status',
      enum: ['sending', 'sent', 'delivered', 'read', 'failed'],
    },
    selected: {
      category: 'State',
      default: false,
      label: 'Selected',
      type: 'boolean',
    },
    disabled: {
      category: 'State',
      default: false,
      label: 'Disabled',
      type: 'boolean',
    },
    compact: {
      category: 'Layout',
      default: false,
      label: 'Compact',
      type: 'boolean',
    },
  },
} as const satisfies ZoraComponentMeta;
