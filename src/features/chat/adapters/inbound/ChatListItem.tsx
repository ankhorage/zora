import React from 'react';

import type { ChatListAvatar, ChatListItemProps } from '../../../../types/chat';
import { Avatar } from '../../../avatar/public';
import { Badge } from '../../../badge/public';
import { View } from '../../../layout/public';
import { ListItem } from '../../../list/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';

/*** Resolves the avatar's accessible name from explicit avatar data or the row title. */
function resolveAvatarName(avatar: ChatListAvatar | undefined, title: React.ReactNode) {
  if (avatar?.name) return avatar.name;
  return typeof title === 'string' ? title : undefined;
}

/*** Composes chat-specific content inside the canonical list row. */
function ChatListItemInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  testID,
  title,
  preview,
  meta,
  timestamp,
  avatar,
  leading,
  trailing,
  unread = false,
  unreadCount,
  selected = false,
  disabled = false,
  compact = false,
  accessibilityLabel,
  onPress,
}: ChatListItemProps) {
  const avatarName = resolveAvatarName(avatar, title);
  return (
    <ListItem
      accessibilityLabel={accessibilityLabel}
      compact={compact}
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      leading={
        leading ?? (
          <Avatar
            color={avatar?.color}
            initials={avatar?.initials}
            label={avatar?.label ?? avatarName}
            name={avatarName}
            shape={avatar?.shape}
            size={avatar?.size ?? (compact ? 's' : 'm')}
            source={avatar?.source}
          />
        )
      }
      selected={selected}
      testID={testID}
      trailing={
        unreadCount != null || trailing != null ? (
          <View align="center" direction="row" gap="s" wrap="nowrap">
            {unreadCount != null ? (
              <Badge color="primary" size="s">
                {unreadCount}
              </Badge>
            ) : null}
            {trailing}
          </View>
        ) : undefined
      }
      onPress={onPress}
    >
      <View gap="xxs">
        <View align="center" direction="row" gap="s" justify="space-between" wrap="nowrap">
          <View flex={1}>
            <Text
              emphasis={disabled ? 'muted' : 'default'}
              numberOfLines={1}
              variant="bodySmall"
              weight={unread || selected ? 'semiBold' : 'medium'}
            >
              {title}
            </Text>
          </View>
          {timestamp != null ? (
            <Text
              color={unread ? 'primary' : undefined}
              emphasis={unread ? 'default' : 'subtle'}
              numberOfLines={1}
              variant="caption"
              weight={unread ? 'semiBold' : 'regular'}
            >
              {timestamp}
            </Text>
          ) : null}
        </View>
        {preview != null ? (
          <Text
            emphasis={unread ? 'default' : 'muted'}
            numberOfLines={1}
            variant="bodySmall"
            weight={unread ? 'medium' : 'regular'}
          >
            {preview}
          </Text>
        ) : null}
        {meta != null ? (
          <Text emphasis="subtle" numberOfLines={1} variant="caption">
            {meta}
          </Text>
        ) : null}
      </View>
    </ListItem>
  );
}

/*** Chat row with avatar, preview, timestamp, and unread content in shared row chrome. */
export const ChatListItem = withZoraThemeScope(ChatListItemInner);
