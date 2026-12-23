import type React from 'react';
import type { ImageSourcePropType } from 'react-native';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { AvatarShape, AvatarSize } from './avatar';
import type { ZoraBaseProps } from './base';
import type { ZoraCardTone } from './card';
import type { ZoraColorValue } from './theme';

export interface PostAuthorAvatar {
  color?: ZoraColorValue;
  initials?: string;
  label?: string;
  name?: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  source?: ImageSourcePropType;
}

export interface PostAuthor {
  name: React.ReactNode;
  avatar?: PostAuthorAvatar;
  subtitle?: React.ReactNode;
}

interface PostCardSourceMedia {
  label: string;
  source: ImageSourcePropType;
  aspectRatio?: number;
  children?: never;
}

interface PostCardCustomMedia {
  children: React.ReactNode;
  aspectRatio?: number;
  label?: string;
  source?: never;
}

export type PostCardMedia = PostCardCustomMedia | PostCardSourceMedia;

export type PostCardContentOrder = 'mediaFirst' | 'textFirst';

export interface PostAction {
  id: string;
  label: string;
  count?: React.ReactNode;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  selected?: boolean;
  onPress?: () => void;
}

export interface PostCommentPreview {
  id: string;
  text: React.ReactNode;
  action?: React.ReactNode;
  author?: PostAuthor;
  meta?: React.ReactNode;
}

export interface PostCardProps extends ZoraBaseProps {
  author: PostAuthor;
  actions?: readonly PostAction[];
  children?: React.ReactNode;
  comments?: readonly PostCommentPreview[];
  compact?: boolean;
  contentOrder?: PostCardContentOrder;
  footer?: React.ReactNode;
  headerAction?: React.ReactNode;
  media?: PostCardMedia | readonly PostCardMedia[];
  text?: React.ReactNode;
  tone?: ZoraCardTone;
  onPress?: () => void;
}
