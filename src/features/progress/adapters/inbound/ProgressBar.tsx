import React from 'react';

import { resolveSurfaceColor, type SurfaceTheme } from '@ankhorage/surface/theme';

import type { ProgressBarProps } from '../../../../types/progress';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { resolvePaint } from '../../../theme/utils/resolvePaint';
import { Text } from '../../../typography/public';
import { PROGRESS_BAR_BORDER_WIDTH } from '../../constants/progressBar';
import { resolveProgressBarHeight } from '../../utils/resolveProgressBarHeight';
import { resolveProgressFraction } from '../../utils/resolveProgressFraction';

import { AnimatedProgressBarFill } from './AnimatedProgressBarFill';

/*** Render a determinate progress indicator and its optional fill-owned label. */
function ProgressBarInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  testID,
  value,
  max = 100,
  color = 'primary',
  label,
  size = 'm',
  animated = false,
  trackColor,
}: ProgressBarProps) {
  const { theme } = useZoraTheme();
  const fraction = resolveProgressFraction({ value, max });
  const height = resolveProgressBarHeight({ theme, size, label });
  const labeled = label !== undefined;
  const role = resolveSurfaceColor(theme, color);
  const trackPaint =
    trackColor === undefined ? undefined : resolveTrackPaint({ theme, trackColor });
  const fillSize = labeled ? { flexGrow: 1 } : { height: '100%' as const };
  const fill = (
    <View
      align="center"
      bg={role.base}
      justify="center"
      style={{ ...fillSize, width: animated ? '100%' : `${fraction * 100}%` }}
    >
      {labeled ? (
        <Text numberOfLines={1} style={{ color: role.onSolidText }} variant="label" weight="medium">
          {label}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View
      accessibilityRole="progressbar"
      bg={trackPaint ?? theme.semantics.neutral.surface}
      borderColor={trackPaint ?? theme.semantics.neutral.divider}
      borderWidth={PROGRESS_BAR_BORDER_WIDTH}
      radius="full"
      style={{ ...(labeled ? { minHeight: height } : { height }), overflow: 'hidden' }}
      testID={testID}
    >
      {animated ? (
        <AnimatedProgressBarFill fraction={fraction} style={fillSize}>
          {fill}
        </AnimatedProgressBarFill>
      ) : (
        fill
      )}
    </View>
  );
}

/*** Paint an exact track swatch, or the soft background of a semantic role. */
function resolveTrackPaint({
  theme,
  trackColor,
}: {
  theme: SurfaceTheme;
  trackColor: NonNullable<ProgressBarProps['trackColor']>;
}): string {
  return typeof trackColor === 'string'
    ? resolveSurfaceColor(theme, trackColor).softBg
    : resolvePaint<string>(theme, trackColor);
}

/***
 * ProgressBar indicator for determinate and indeterminate loading states.
 */
export const ProgressBar = withZoraThemeScope(ProgressBarInner);
