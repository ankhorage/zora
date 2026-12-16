import React from 'react';

import { Waveform as VisualizationWaveform } from '@ankhorage/visualizations/react-native';

import { resolveProgressRole } from '../../../../types/progress';
import type { WaveformProps } from '../../../../types/waveform';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

const DEFAULT_WAVEFORM_HEIGHT = 64;
const DEFAULT_WAVEFORM_WIDTH = 240;

/*** Renders the published Waveform visualization with ZORA theme colors and normalized seek interaction. */
export const Waveform = withZoraThemeScope(WaveformInner);

/*** Resolves themed colors and delegates drawing, geometry and sampling to the visualization package. */
function WaveformInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  accessibilityLabel = 'Waveform',
  color = 'neutral',
  height = DEFAULT_WAVEFORM_HEIGHT,
  progressColor = 'primary',
  testID,
  width = DEFAULT_WAVEFORM_WIDTH,
  onSeek,
  ...rendererProps
}: WaveformProps) {
  const { theme } = useZoraTheme();
  const passive = interactionPolicy === 'passive';

  return (
    <View testID={testID}>
      <VisualizationWaveform
        {...rendererProps}
        accessibilityLabel={accessibilityLabel}
        color={resolveProgressRole(theme, color).base}
        height={height}
        progressColor={resolveProgressRole(theme, progressColor).base}
        width={width}
        onRangeChange={passive ? undefined : rendererProps.onRangeChange}
        onSeek={passive ? undefined : onSeek}
      />
    </View>
  );
}
