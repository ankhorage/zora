import React from 'react';

import { LevelMeter as VisualizationLevelMeter } from '@ankhorage/visualizations/react-native';

import type { LevelMeterProps } from '../../../../types/level-meter';
import { resolveProgressRole } from '../../../../types/progress';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

/*** Renders the published LevelMeter visualization with ZORA theme colors. */
export const LevelMeter = withZoraThemeScope(LevelMeterInner);

/*** Resolves themed colors and delegates drawing and scaling to the visualization package. */
function LevelMeterInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  accessibilityLabel = 'Level meter',
  color = 'primary',
  height = 12,
  peakColor = 'warning',
  scale,
  state,
  testID,
  width = 160,
}: LevelMeterProps) {
  const { theme } = useZoraTheme();

  return (
    <View testID={testID}>
      <VisualizationLevelMeter
        accessibilityLabel={accessibilityLabel}
        backgroundColor={theme.semantics.neutral.surface}
        color={resolveProgressRole(theme, color).base}
        height={height}
        peakColor={resolveProgressRole(theme, peakColor).base}
        scale={scale}
        state={state}
        width={width}
      />
    </View>
  );
}
