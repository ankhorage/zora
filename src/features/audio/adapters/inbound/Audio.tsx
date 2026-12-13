import React from 'react';

import { Pressable } from '@ankhorage/surface/pressable';

import type { AudioProps } from '../../../../types/audio';
import { IconButton } from '../../../button/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';
import { useAudioController } from '../../composition/useAudioController';

const AUDIO_CONTROL_TRACK_WIDTH = 160;

/** Renders the canonical themed Audio player backed by Expo Audio. */
export const Audio = withZoraThemeScope(AudioInner);

/** Keeps a value inside an inclusive fractional range. */
function clampFraction(value: number): number {
  return Math.max(0, Math.min(1, value));
}

/** Normalizes a finite non-negative playback value. */
function normalizePlaybackTime(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Formats a playback duration as minutes and seconds. */
function formatAudioTime(value: number): string {
  const seconds = Math.floor(normalizePlaybackTime(value));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/** Renders an accessible themed press target for an audio playback range. */
function AudioRange({
  accessibilityLabel,
  color,
  disabled,
  onChange,
  value,
}: {
  readonly accessibilityLabel: string;
  readonly color: string;
  readonly disabled: boolean;
  readonly value: number;
  readonly onChange: (value: number) => void;
}) {
  const { theme } = useZoraTheme();
  const fraction = clampFraction(value);

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="adjustable"
      accessibilityState={{ disabled }}
      bg={theme.semantics.neutral.surface}
      disabled={disabled}
      height={16}
      radius="full"
      style={{ justifyContent: 'center', width: AUDIO_CONTROL_TRACK_WIDTH }}
      onPress={(event) =>
        onChange(clampFraction(event.nativeEvent.locationX / AUDIO_CONTROL_TRACK_WIDTH))
      }
    >
      <View bg={color} height={4} radius="full" style={{ width: `${fraction * 100}%` }} />
    </Pressable>
  );
}

/** Owns Expo Audio playback state and composes the portable themed player controls. */
function AudioInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  source,
  testID,
}: AudioProps) {
  const { theme } = useZoraTheme();
  const controller = useAudioController(source);
  const duration = normalizePlaybackTime(controller.duration);
  const currentTime = Math.min(normalizePlaybackTime(controller.currentTime), duration || Infinity);
  const progress = duration > 0 ? currentTime / duration : 0;
  const disabled = interactionPolicy === 'passive' || !source || !controller.isLoaded;

  /** Seeks the Expo player to a fraction of its current duration. */
  const seek = React.useCallback(
    (fraction: number) => {
      if (duration <= 0 || disabled) return;
      void controller.seekTo(clampFraction(fraction) * duration).catch(() => undefined);
    },
    [controller, disabled, duration],
  );

  /** Updates the player volume immediately from the themed volume range. */
  const changeVolume = React.useCallback(
    (nextVolume: number) => {
      if (disabled) return;
      const resolvedVolume = clampFraction(nextVolume);
      controller.setVolume(resolvedVolume);
    },
    [controller, disabled],
  );

  /** Toggles the current Expo Audio player state. */
  const togglePlayback = React.useCallback(() => {
    if (disabled) return;
    if (controller.playing) {
      controller.pause();
      return;
    }
    controller.play();
  }, [controller, disabled]);

  return (
    <View
      accessibilityLabel="Audio player"
      accessibilityRole="summary"
      bg={theme.semantics.surface.raised}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={1}
      gap="s"
      p="m"
      radius="m"
      testID={testID}
    >
      <View align="center" direction="row" gap="s" wrap="nowrap">
        <IconButton
          disabled={disabled}
          icon={{ name: controller.playing ? 'pause' : 'play' }}
          interactionPolicy={interactionPolicy}
          label={controller.playing ? 'Pause audio' : 'Play audio'}
          onPress={togglePlayback}
        />
        <AudioRange
          accessibilityLabel="Audio progress"
          color={theme.semantics.action.primary.base}
          disabled={disabled || duration <= 0}
          value={progress}
          onChange={seek}
        />
        <Text accessibilityLiveRegion="polite" emphasis="muted" variant="caption">
          {`${formatAudioTime(currentTime)} / ${formatAudioTime(duration)}`}
        </Text>
      </View>
      <View align="center" direction="row" gap="s" wrap="nowrap">
        <Text accessibilityLabel="Volume" emphasis="muted" variant="caption">
          Volume
        </Text>
        <AudioRange
          accessibilityLabel="Audio volume"
          color={theme.semantics.action.primary.base}
          disabled={disabled}
          value={controller.volume}
          onChange={changeVolume}
        />
      </View>
    </View>
  );
}
