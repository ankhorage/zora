import React from 'react';

import { Pressable } from '@ankhorage/surface/pressable';

import type {
  ChatMessageBubbleAvatar,
  ChatMessageBubbleDirection,
  ChatMessageBubbleProps,
  ChatMessageBubbleStatus,
} from '../../../../types/chat';
import { Avatar } from '../../../avatar/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

function resolveAvatarName({
  avatar,
  authorName,
}: {
  authorName: React.ReactNode | undefined;
  avatar: ChatMessageBubbleAvatar | undefined;
}): string | undefined {
  if (avatar?.name) return avatar.name;
  return typeof authorName === 'string' ? authorName : undefined;
}

function resolvePadding(compact: boolean) {
  return compact ? { px: 'm' as const, py: 's' as const } : { px: 'm' as const, py: 'm' as const };
}

function resolveStatusLabel(status: ChatMessageBubbleStatus): string {
  switch (status) {
    case 'sending':
      return 'Sending';
    case 'sent':
      return 'Sent';
    case 'delivered':
      return 'Delivered';
    case 'read':
      return 'Read';
    case 'failed':
      return 'Failed';
    default:
      return status;
  }
}

function isMessageBubbleStatus(
  status: ChatMessageBubbleProps['status'],
): status is ChatMessageBubbleStatus {
  return (
    status === 'sending' ||
    status === 'sent' ||
    status === 'delivered' ||
    status === 'read' ||
    status === 'failed'
  );
}

function resolveStatus(status: ChatMessageBubbleProps['status']) {
  if (status == null) return null;
  return isMessageBubbleStatus(status) ? resolveStatusLabel(status) : status;
}

function resolveBubbleStyles({
  direction,
  disabled,
  hovered,
  pressed,
  selected,
  theme,
}: {
  direction: ChatMessageBubbleDirection;
  disabled: boolean;
  hovered: boolean;
  pressed: boolean;
  selected: boolean;
  theme: ReturnType<typeof useZoraTheme>['theme'];
}) {
  const borderColor = selected ? theme.semantics.border.focus : theme.semantics.border.default;

  if (direction === 'system') {
    return {
      bg: selected ? theme.semantics.neutral.surface : 'transparent',
      borderColor,
      borderWidth: selected ? 1 : 0,
      opacity: disabled ? 0.72 : 1,
    };
  }

  const interactiveBg = pressed
    ? theme.semantics.neutral.surfaceActive
    : hovered
      ? theme.semantics.neutral.surfaceHover
      : undefined;

  return {
    bg:
      interactiveBg ??
      (direction === 'outgoing' ? theme.semantics.neutral.surface : theme.semantics.surface.raised),
    borderColor,
    borderWidth: selected ? 1 : 0,
    opacity: disabled ? 0.72 : 1,
  };
}

function MessageAvatar({
  avatar,
  authorName,
  compact,
}: {
  authorName: React.ReactNode | undefined;
  avatar: ChatMessageBubbleAvatar;
  compact: boolean;
}) {
  const avatarName = resolveAvatarName({ avatar, authorName });

  return (
    <Avatar
      color={avatar.color}
      initials={avatar.initials}
      label={avatar.label ?? avatarName}
      name={avatarName}
      shape={avatar.shape}
      size={avatar.size ?? (compact ? 'xs' : 's')}
      source={avatar.source}
    />
  );
}

function ChatMessageBubbleInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  testID,
  direction = 'incoming',
  text,
  children,
  author,
  timestamp,
  meta,
  status,
  leading,
  trailing,
  footer,
  selected = false,
  disabled = false,
  compact = false,
  accessibilityLabel,
  onPress,
}: ChatMessageBubbleProps) {
  const { theme } = useZoraTheme();
  const padding = resolvePadding(compact);
  const isInteractive = Boolean(onPress);
  const isOutgoing = direction === 'outgoing';
  const isSystem = direction === 'system';
  const renderedStatus = resolveStatus(status);
  const authorName = author?.name;
  const authorAvatar = author?.avatar;
  const hasAuthorName = authorName != null && !isOutgoing && !isSystem;
  const hasAvatar = authorAvatar != null && !isOutgoing && !isSystem;
  const hasMetaRow = timestamp != null || meta != null || renderedStatus != null;

  const renderBubble = ({ pressed, hovered }: { hovered: boolean; pressed: boolean }) => {
    const styles = resolveBubbleStyles({ direction, disabled, hovered, pressed, selected, theme });

    return (
      <View
        bg={styles.bg}
        borderColor={styles.borderColor}
        borderWidth={styles.borderWidth}
        px={padding.px}
        py={padding.py}
        radius={isSystem ? 'm' : 'l'}
        style={{ maxWidth: compact ? 420 : 560, opacity: styles.opacity }}
      >
        <View align={isSystem ? 'center' : 'flex-start'} gap={compact ? 'xxs' : 'xs'}>
          {hasAuthorName ? (
            <Text emphasis="muted" variant="caption" weight="semiBold">
              {authorName}
            </Text>
          ) : null}
          {text != null ? (
            <Text align={isSystem ? 'center' : undefined} emphasis={disabled ? 'muted' : 'default'}>
              {text}
            </Text>
          ) : null}
          {children != null ? <View width="100%">{children}</View> : null}
          {hasMetaRow ? (
            <View
              align="center"
              direction="row"
              gap="xs"
              justify={isOutgoing ? 'flex-end' : isSystem ? 'center' : 'flex-start'}
              wrap="wrap"
            >
              {timestamp != null ? (
                <Text emphasis="subtle" variant="caption">
                  {timestamp}
                </Text>
              ) : null}
              {meta != null ? (
                <Text emphasis="subtle" variant="caption">
                  {meta}
                </Text>
              ) : null}
              {renderedStatus != null ? (
                <Text
                  color={status === 'failed' ? 'danger' : undefined}
                  emphasis={status === 'failed' ? 'default' : 'subtle'}
                  variant="caption"
                >
                  {renderedStatus}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    );
  };

  const bubbleContent = isInteractive ? (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      radius={isSystem ? 'm' : 'l'}
      testID={testID}
      onPress={onPress}
    >
      {(state) => renderBubble({ pressed: state.pressed, hovered: state.hovered })}
    </Pressable>
  ) : (
    <View testID={testID}>{renderBubble({ pressed: false, hovered: false })}</View>
  );

  return (
    <View gap="xs" style={{ width: '100%' }}>
      <View
        align="flex-end"
        direction="row"
        gap="s"
        justify={isSystem ? 'center' : isOutgoing ? 'flex-end' : 'flex-start'}
        wrap="nowrap"
      >
        {!isOutgoing && !isSystem ? (
          <View>
            {leading ??
              (hasAvatar ? (
                <MessageAvatar authorName={authorName} avatar={authorAvatar} compact={compact} />
              ) : null)}
          </View>
        ) : null}
        {isOutgoing && trailing ? <View>{trailing}</View> : null}
        {bubbleContent}
        {isOutgoing && leading ? <View>{leading}</View> : null}
        {!isOutgoing && !isSystem && trailing ? <View>{trailing}</View> : null}
      </View>
      {footer != null ? (
        <View alignSelf={isOutgoing ? 'flex-end' : isSystem ? 'center' : 'flex-start'}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}

/***
 * Message bubble pattern for chat UIs with direction and status styling.
 *
 
 */
export const ChatMessageBubble = withZoraThemeScope(ChatMessageBubbleInner);
