import React from 'react';

import { Spectrogram as VisualizationSpectrogram } from '@ankhorage/visualizations/react-native';

import type { SpectrogramProps } from '../../../../types/spectrogram';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

/*** Renders the published Spectrogram visualization with a ZORA theme color mapping. */
export const Spectrogram = withZoraThemeScope(SpectrogramInner);

/*** Derives the magnitude palette from theme semantics and delegates drawing to the visualization package. */
function SpectrogramInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  accessibilityLabel = 'Spectrogram',
  data,
  height = 120,
  scales,
  testID,
  width = 240,
}: SpectrogramProps) {
  const { theme } = useZoraTheme();
  const colorMapping = React.useMemo(
    () => ({
      colors: [
        theme.semantics.neutral.surface,
        theme.semantics.action.primary.base,
        theme.semantics.warning.base,
        theme.semantics.error.base,
      ],
    }),
    [theme],
  );

  return (
    <View testID={testID}>
      <VisualizationSpectrogram
        accessibilityLabel={accessibilityLabel}
        colorMapping={colorMapping}
        data={data}
        height={height}
        scales={scales}
        width={width}
      />
    </View>
  );
}
