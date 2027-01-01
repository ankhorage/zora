import React from 'react';

import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { EmptyStateProps } from '../../../../types/empty-state';
import { Button } from '../../../button/public';
import { Card } from '../../../card/public';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Heading, Text } from '../../../typography/public';

function EmptyStateInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  variant = 'surface',
  align = 'start',
  color,
  icon,
  title,
  description,
  eyebrow,
  primaryAction,
  secondaryAction,
  footer,
  testID,
}: EmptyStateProps) {
  const { theme } = useZoraTheme();
  const inline = variant === 'inline';
  const centered = align === 'center';
  const textAlign = centered ? 'center' : undefined;

  const content = (
    <View align={centered ? 'center' : undefined} gap="sm" testID={inline ? testID : undefined}>
      {icon ? (
        <Icon
          {...icon}
          color={color ? resolveSurfaceColor(theme, color).base : theme.semantics.content.muted}
        />
      ) : null}
      <View gap="xs">
        {eyebrow ? (
          <Text align={textAlign} emphasis="muted" variant="caption" weight="semiBold">
            {eyebrow}
          </Text>
        ) : null}
        {inline ? (
          <Text
            align={textAlign}
            color={color}
            emphasis={color || description ? 'default' : 'muted'}
            variant="bodySmall"
          >
            {title}
          </Text>
        ) : (
          <Heading level={3} size="h5">
            {title}
          </Heading>
        )}
        {description ? (
          <Text align={textAlign} emphasis="muted" variant="bodySmall">
            {description}
          </Text>
        ) : null}
      </View>
      {primaryAction || secondaryAction ? (
        <View direction={{ base: 'column', md: 'row' }} gap="s">
          {primaryAction ? (
            <Button
              color={primaryAction.color}
              interactionPolicy={interactionPolicy}
              variant={primaryAction.variant}
              onPress={primaryAction.onPress}
            >
              {primaryAction.label}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button
              color={secondaryAction.color ?? 'neutral'}
              interactionPolicy={interactionPolicy}
              variant={secondaryAction.variant ?? 'soft'}
              onPress={secondaryAction.onPress}
            >
              {secondaryAction.label}
            </Button>
          ) : null}
        </View>
      ) : null}
      {footer}
    </View>
  );

  if (inline) return content;

  return (
    <Card compact interactionPolicy={interactionPolicy} testID={testID} tone="subtle">
      {content}
    </Card>
  );
}

/***
 * Reusable status content for empty, error, unauthorized, and success states.
 *
 * `EmptyState` combines an optional icon, concise copy, and primary and secondary actions on a
 * card surface, or inline without one, so apps can guide users without custom wiring.
 *
 */
export const EmptyState = withZoraThemeScope(EmptyStateInner);
