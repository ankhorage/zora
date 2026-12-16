import React from 'react';

import { SpectrumAnalyzer as VisualizationSpectrumAnalyzer } from '@ankhorage/visualizations/react-native';

import { resolveProgressRole } from '../../../../types/progress';
import type { SpectrumAnalyzerProps } from '../../../../types/spectrum-analyzer';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

/*** Renders the published SpectrumAnalyzer visualization with ZORA theme colors. */
export const SpectrumAnalyzer = withZoraThemeScope(SpectrumAnalyzerInner);

/*** Resolves themed colors and delegates drawing and scaling to the visualization package. */
function SpectrumAnalyzerInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  accessibilityLabel = 'Spectrum analyzer',
  barGap,
  color = 'primary',
  data,
  frequencyScale,
  height = 96,
  magnitudeScale,
  testID,
  width = 240,
}: SpectrumAnalyzerProps) {
  const { theme } = useZoraTheme();

  return (
    <View testID={testID}>
      <VisualizationSpectrumAnalyzer
        accessibilityLabel={accessibilityLabel}
        barGap={barGap}
        color={resolveProgressRole(theme, color).base}
        data={data}
        frequencyScale={frequencyScale}
        height={height}
        magnitudeScale={magnitudeScale}
        width={width}
      />
    </View>
  );
}
