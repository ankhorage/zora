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

  /** Adapts the renderer's raw normalized seek number to the manifest event payload. */
  const seek = React.useCallback(
    (progress: number) => {
      onSeek?.({ progress });
    },
    [onSeek],
  );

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
        onSeek={passive || !onSeek ? undefined : seek}
      />
    </View>
  );
}
