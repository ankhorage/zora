import React from 'react';

import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { ProgressBarProps } from '../../../../types/progress';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';
import { PROGRESS_BAR_BORDER_WIDTH } from '../../constants/progressBar';
import { resolveProgressBarHeight } from '../../utils/resolveProgressBarHeight';
import { resolveProgressFraction } from '../../utils/resolveProgressFraction';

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
}: ProgressBarProps) {
  const { theme } = useZoraTheme();
  const fraction = resolveProgressFraction({ value, max });
  const height = resolveProgressBarHeight({ theme, size, label });
  const labeled = label !== undefined;
  const role = resolveSurfaceColor(theme, color);

  return (
    <View
      accessibilityRole="progressbar"
      bg={theme.semantics.neutral.surface}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={PROGRESS_BAR_BORDER_WIDTH}
      radius="full"
      style={{ ...(labeled ? { minHeight: height } : { height }), overflow: 'hidden' }}
      testID={testID}
    >
      <View
        align="center"
        bg={role.base}
        justify="center"
        style={{
          ...(labeled ? { flexGrow: 1 } : { height: '100%' }),
          width: `${fraction * 100}%`,
        }}
      >
        {labeled ? (
          <Text
            numberOfLines={1}
            style={{ color: role.onSolidText }}
            variant="label"
            weight="medium"
          >
            {label}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

/***
 * ProgressBar indicator for determinate and indeterminate loading states.
 */
export const ProgressBar = withZoraThemeScope(ProgressBarInner);
