import React from 'react';

import type { ChatListAvatar, ChatListItemProps } from '../../../../types/chat';
import { Avatar } from '../../../avatar/public';
import { Badge } from '../../../badge/public';
import { View } from '../../../layout/public';
import { ListItem } from '../../../list/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';

function resolveAvatarName({
  avatar,
  title,
}: {
  avatar: ChatListAvatar | undefined;
  title: React.ReactNode;
}): string | undefined {
  if (avatar?.name) {
    return avatar.name;
  }

  return typeof title === 'string' ? title : undefined;
}

function renderUnreadCount(unreadCount: React.ReactNode) {
  if (unreadCount == null) {
    return null;
  }

  return (
    <Badge color="primary" size="s">
      {unreadCount}
    </Badge>
  );
}

/*** Renders the preview and meta column with the unread badge and trailing content beside it. */
function renderSecondaryRow({
  meta,
  preview,
  trailing,
  unread,
  unreadCount,
}: Pick<ChatListItemProps, 'meta' | 'preview' | 'trailing' | 'unreadCount'> & { unread: boolean }) {
  const hasPreview = preview != null;
  const hasMeta = meta != null;
  const hasAside = unreadCount != null || trailing != null;
  if (!hasPreview && !hasMeta && !hasAside) {
    return null;
  }

  return (
    <View align="center" direction="row" gap="s" justify="space-between" wrap="nowrap">
      <View flex={1}>
        <View gap="xxs">
          {hasPreview ? (
            <Text
              emphasis={unread ? 'default' : 'muted'}
              numberOfLines={1}
              variant="bodySmall"
              weight={unread ? 'medium' : 'regular'}
            >
              {preview}
            </Text>
          ) : null}
          {hasMeta ? (
            <Text emphasis="subtle" numberOfLines={1} variant="caption">
              {meta}
            </Text>
          ) : null}
        </View>
      </View>

      {hasAside ? (
        <View align="center" direction="row" gap="s" wrap="nowrap">
          {renderUnreadCount(unreadCount)}
          {trailing}
        </View>
      ) : null}
    </View>
  );
}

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
  const avatarName = resolveAvatarName({ avatar, title });
  const hasTimestamp = timestamp != null;
  const press: { onPress: () => void } | { onPress?: never } = onPress ? { onPress } : {};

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
      {...press}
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
          {hasTimestamp ? (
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

        {renderSecondaryRow({ meta, preview, trailing, unread, unreadCount })}
      </View>
    </ListItem>
  );
}

/***
 * Chat-style list row with avatar, title, preview text, and unread indicators.
 *
 
 */
export const ChatListItem = withZoraThemeScope(ChatListItemInner);
