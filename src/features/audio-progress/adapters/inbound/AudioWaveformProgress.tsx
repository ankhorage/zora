import React from 'react';

import type { AudioWaveformProgressProps } from '../../../../types/audio-waveform-progress';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';
import { Waveform } from '../../../waveform/public';
import { formatAudioProgressTime } from '../../utils/formatAudioProgressTime';
import { resolveAudioProgressFraction } from '../../utils/resolveAudioProgressFraction';

/*** Renders a compact seekable waveform with played styling and optional time labels. */
export const AudioWaveformProgress = withZoraThemeScope(AudioWaveformProgressInner);

/*** Composes the themed Waveform with time labels and converts normalized seeks to seconds. */
function AudioWaveformProgressInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  accessibilityLabel = 'Audio progress',
  currentTime = 0,
  data,
  duration = 0,
  height = 32,
  playedColor = 'primary',
  showTime = true,
  testID,
  unplayedColor = 'neutral',
  width = 200,
  onSeek,
}: AudioWaveformProgressProps) {
  const progress = resolveAudioProgressFraction(currentTime, duration);
  const seekable = duration > 0 && Number.isFinite(duration);

  /** Converts a normalized waveform position into a time in seconds. */
  const seek = React.useCallback(
    ({ progress: fraction }: { readonly progress: number }) => {
      if (!seekable) return;
      onSeek?.({ time: Math.max(0, Math.min(1, fraction)) * duration });
    },
    [duration, onSeek, seekable],
  );

  return (
    <View align="center" direction="row" gap="s" testID={testID} wrap="nowrap">
      {showTime ? (
        <Text accessibilityLiveRegion="polite" emphasis="muted" variant="caption">
          {formatAudioProgressTime(currentTime)}
        </Text>
      ) : null}
      <Waveform
        accessibilityLabel={accessibilityLabel}
        color={unplayedColor}
        data={data}
        height={height}
        interactionPolicy={interactionPolicy}
        progress={progress}
        progressColor={playedColor}
        variant="bars"
        width={width}
        onSeek={seekable ? seek : undefined}
      />
      {showTime ? (
        <Text emphasis="muted" variant="caption">
          {formatAudioProgressTime(duration)}
        </Text>
      ) : null}
    </View>
  );
}
