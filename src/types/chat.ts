import type React from 'react';
import type { ImageSourcePropType } from 'react-native';

import type { AvatarShape, AvatarSize } from './avatar';
import type { ZoraBaseProps } from './base';
import type { ZoraColor } from './theme';

export interface ChatListAvatar {
  color?: ZoraColor;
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

export type MessageBubbleDirection = 'incoming' | 'outgoing' | 'system';
export type MessageBubbleStatus = 'delivered' | 'failed' | 'read' | 'sending' | 'sent';
type MessageBubbleStatusContent = Exclude<React.ReactNode, string> | MessageBubbleStatus;

export interface MessageBubbleAvatar {
  color?: ZoraColor;
  initials?: string;
  label?: string;
  name?: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  source?: ImageSourcePropType;
}

export interface MessageBubbleAuthor {
  avatar?: MessageBubbleAvatar;
  name?: React.ReactNode;
}

export interface MessageBubbleProps extends ZoraBaseProps {
  accessibilityLabel?: string;
  author?: MessageBubbleAuthor;
  children?: React.ReactNode;
  compact?: boolean;
  direction?: MessageBubbleDirection;
  disabled?: boolean;
  footer?: React.ReactNode;
  leading?: React.ReactNode;
  meta?: React.ReactNode;
  selected?: boolean;
  status?: MessageBubbleStatusContent;
  text?: React.ReactNode;
  timestamp?: React.ReactNode;
  trailing?: React.ReactNode;
  onPress?: () => void;
}
