import type React from 'react';
import type { ImageSourcePropType } from 'react-native';

import type { AvatarShape, AvatarSize } from './avatar';
import type { ZoraBaseProps } from './base';
import type { ZoraColorValue } from './theme';

export interface ChatListAvatar {
  color?: ZoraColorValue;
  initials?: string;
  label?: string;
  name?: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  source?: ImageSourcePropType;
}

export interface ChatListItemProps extends ZoraBaseProps {
  title: React.ReactNode;
  accessibilityLabel?: string;
  avatar?: ChatListAvatar;
  compact?: boolean;
  disabled?: boolean;
  leading?: React.ReactNode;
  meta?: React.ReactNode;
  preview?: React.ReactNode;
  selected?: boolean;
  timestamp?: React.ReactNode;
  trailing?: React.ReactNode;
  unread?: boolean;
  unreadCount?: React.ReactNode;
  onPress?: () => void;
}

export type ChatMessageBubbleDirection = 'incoming' | 'outgoing' | 'system';
export type ChatMessageBubbleStatus = 'delivered' | 'failed' | 'read' | 'sending' | 'sent';
type ChatMessageBubbleStatusContent = ChatMessageBubbleStatus | Exclude<React.ReactNode, string>;

export interface ChatMessageBubbleAvatar {
  color?: ZoraColorValue;
  initials?: string;
  label?: string;
  name?: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  source?: ImageSourcePropType;
}

export interface ChatMessageBubbleAuthor {
  avatar?: ChatMessageBubbleAvatar;
  name?: React.ReactNode;
}

export interface ChatMessageBubbleProps extends ZoraBaseProps {
  accessibilityLabel?: string;
  author?: ChatMessageBubbleAuthor;
  children?: React.ReactNode;
  compact?: boolean;
  direction?: ChatMessageBubbleDirection;
  disabled?: boolean;
  footer?: React.ReactNode;
  leading?: React.ReactNode;
  meta?: React.ReactNode;
  selected?: boolean;
  status?: ChatMessageBubbleStatusContent;
  text?: React.ReactNode;
  timestamp?: React.ReactNode;
  trailing?: React.ReactNode;
  onPress?: () => void;
}
