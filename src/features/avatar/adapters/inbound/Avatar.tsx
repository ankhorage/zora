import React from 'react';

import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { AvatarProps, AvatarShape, AvatarSize } from '../../../../types/avatar';
import type { ZoraColorValue } from '../../../../types/theme';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text, type TextVariant } from '../../../typography/public';
import { resolveAvatarInitials } from '../../utils/resolveAvatarInitials';
/***
 * Displays a user or entity avatar with image support and initials fallback.
 */
export const Avatar = withZoraThemeScope(AvatarInner);

function resolveAvatarSize(size: AvatarSize): number {
  switch (size) {
    case 'xs':
      return 24;
    case 's':
      return 32;
    case 'l':
      return 48;
    case 'xl':
      return 64;
    case 'm':
    default:
      return 40;
  }
}

function resolveTextColor(color: ZoraColorValue): undefined | ZoraColorValue {
  return color === 'neutral' ? undefined : color;
}

function resolveTextVariant(size: AvatarSize): TextVariant {
  switch (size) {
    case 'xs':
    case 's':
      return 'caption';
    case 'l':
      return 'bodySmall';
    case 'xl':
      return 'lead';
    case 'm':
    default:
      return 'label';
  }
}

function resolveRadius(shape: AvatarShape): 'full' | 'l' {
  return shape === 'circle' ? 'full' : 'l';
}

function AvatarInner({
  themeId: _themeId,
  mode: _mode,
  testID,
  source,
  name,
  initials,
  iconFallback,
  label,
  size = 'm',
  shape = 'circle',
  color = 'neutral',
  interactionPolicy: _interactionPolicy,
}: AvatarProps) {
  const { theme } = useZoraTheme();
  const resolvedSize = resolveAvatarSize(size);
  const resolvedInitials = initials ?? resolveAvatarInitials(name);
  const role = resolveSurfaceColor(theme, color);
  const backgroundColor = color === 'neutral' ? theme.semantics.neutral.surface : role.softBg;
  const contentColor = color === 'neutral' ? theme.semantics.content.default : role.base;
  const radius = resolveRadius(shape);

  const renderFallback = () => {
    if (resolvedInitials) {
      return (
        <Text color={resolveTextColor(color)} variant={resolveTextVariant(size)} weight="semiBold">
          {resolvedInitials}
        </Text>
      );
    }

    if (iconFallback) {
      const iconSize = Math.max(16, Math.round(resolvedSize * 0.48));
      return <Icon {...iconFallback} color={contentColor} size={iconSize} />;
    }

    return null;
  };

  return (
    <View
      accessibilityLabel={label}
      bg={backgroundColor}
      height={resolvedSize}
      radius={radius}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
      testID={testID}
      width={resolvedSize}
    >
      {source ? (
        <Image
          accessibilityLabel={label}
          height={resolvedSize}
          source={source}
          width={resolvedSize}
        />
      ) : (
        renderFallback()
      )}
    </View>
  );
}
