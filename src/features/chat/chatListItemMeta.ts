import type { ZoraComponentMeta } from '../../types/authoring';
import { AVATAR_PROP_FIELDS } from '../avatar/constants/fields';

export const chatListItemMeta = {
  name: 'ChatListItem',
  category: 'pattern',
  description:
    'Conversation preview row with avatar, title, preview text, timestamp, and unread state.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Chat list item',
    icon: { name: 'chatbubble-outline' },
    defaultProps: {
      title: 'Ada Lovelace',
      preview: 'Can you review the latest UI update?',
      timestamp: '2m',
      avatar: {
        name: 'Ada Lovelace',
      },
    },
  },
  props: {
    title: {
      category: 'Content',
      default: 'Ada Lovelace',
      label: 'Title',
      type: 'string',
    },
    avatar: {
      category: 'Content',
      label: 'Avatar',
      type: 'object',
      fields: AVATAR_PROP_FIELDS,
    },
    preview: {
      category: 'Content',
      label: 'Preview',
      type: 'string',
    },
    meta: {
      category: 'Content',
      label: 'Meta',
      type: 'string',
    },
    timestamp: {
      category: 'Content',
      label: 'Timestamp',
      type: 'string',
    },
    unread: {
      category: 'State',
      default: false,
      label: 'Unread',
      type: 'boolean',
    },
    unreadCount: {
      category: 'State',
      label: 'Unread count',
      type: 'string',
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
