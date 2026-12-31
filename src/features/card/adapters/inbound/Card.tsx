import React from 'react';

import { Card as SurfaceCard } from '@ankhorage/surface/card';

import type { CardProps } from '../../../../types/card';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { resolvePaint } from '../../../theme/utils/resolvePaint';
import { Heading } from '../../../typography/public';
import { Text } from '../../../typography/public';
import { resolveCardStyle } from '../../utils/resolveCardStyle';
import { resolveCardThemeRecipe } from '../../utils/resolveCardThemeRecipe';
import { resolveCardVariant } from '../../utils/resolveCardVariant';
import { cardThemeRecipeMeta } from '../../utils/themeRecipeMeta';
/***
 * Structured content container with built-in heading, description, actions, and footer slots.
 *
 * Use `Card` for reusable content blocks that should inherit ZORA spacing,
 * radius, tone, and responsive header layout without hand-assembling primitives.
 *
 */
export const Card = withZoraThemeScope(CardInner);

function CardInner({
  themeId: _themeId,
  mode: _mode,
  children,
  title,
  description,
  eyebrow,
  actions,
  footer,
  tone,
  compact,
  padding,
  radius,
  bg,
  style,
  onPress,
  interactionPolicy,
  ...props
}: CardProps) {
  const { theme } = useZoraTheme();
  const themeFields = useZoraThemeRecipe(cardThemeRecipeMeta);
  const recipe = resolveCardThemeRecipe({ tone, compact, padding, radius, themeFields });
  const hasHeader = [eyebrow, title, description, actions].some((item) => item != null);
  const hasFooter = footer !== undefined;
  const gap = recipe.compact ? 'sm' : 'm';
  const isInteractive = Boolean(onPress) && !actions;
  const passive = interactionPolicy === 'passive';

  return (
    <SurfaceCard
      {...props}
      p={recipe.padding}
      radius={recipe.radius}
      style={resolveCardStyle(style, resolvePaint(theme, bg))}
      variant={resolveCardVariant(recipe.tone)}
      onPress={isInteractive && !passive ? onPress : undefined}
    >
      <View gap={gap}>
        {hasHeader ? (
          <View
            align={{ base: 'flex-start', md: 'center' }}
            direction={{ base: 'column', md: 'row' }}
            gap="m"
            justify="space-between"
          >
            <View flex={{ md: 1 }} width={{ base: '100%', md: 'auto' }}>
              <View gap="xs">
                {eyebrow ? (
                  <Text emphasis="muted" variant="caption" weight="semiBold">
                    {eyebrow}
                  </Text>
                ) : null}
                {title ? (
                  <Heading level={3} size={recipe.compact ? 'h5' : 'h4'}>
                    {title}
                  </Heading>
                ) : null}
                {description ? (
                  <Text emphasis="muted" variant="bodySmall">
                    {description}
                  </Text>
                ) : null}
              </View>
            </View>
            {actions ? <View>{actions}</View> : null}
          </View>
        ) : null}

        {children ? <View>{children}</View> : null}

        {hasFooter ? <View pt="xs">{footer}</View> : null}
      </View>
    </SurfaceCard>
  );
}
