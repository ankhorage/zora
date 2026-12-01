import {
  type PlayingChangeEventPayload,
  type SourceLoadEventPayload,
  type TimeUpdateEventPayload,
  useVideoPlayer,
  VideoView,
  type VolumeChangeEventPayload,
} from 'expo-video';
import React from 'react';
import { Pressable } from 'react-native';

import type { VideoProps } from '../../../../types/video';
import { IconButton } from '../../../button/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

/*** Renders Expo-backed video playback through ZORA's portable source and themed controls. */
export const Video = withZoraThemeScope(VideoInner);

/*** Configures the adapter-private Expo player for the ZORA control surface. */
function configureVideoPlayer(player: ReturnType<typeof useVideoPlayer>, volume: number): void {
  player.timeUpdateEventInterval = 0.25;
  setVideoPlayerVolume(player, volume);
}

/*** Renders one Video player and synchronizes its themed controls with Expo playback state. */
function VideoInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  source,
  poster,
  aspectRatio = 16 / 9,
  contentFit = 'contain',
  volume = 1,
  accessibilityLabel = 'Video player',
  testID,
}: VideoProps) {
  const { theme } = useZoraTheme();
  const videoRef = React.useRef<VideoView>(null);
  const player = useVideoPlayer(source ?? null, (nextPlayer) =>
    configureVideoPlayer(nextPlayer, volume),
  );
  const playbackEvents = useVideoPlayerEvents(player);
  const [renderedSource, setRenderedSource] = React.useState<VideoProps['source']>(null);
  const [progressWidth, setProgressWidth] = React.useState(0);
  const currentTime = playbackEvents.timeUpdate?.currentTime ?? player.currentTime;
  const duration = playbackEvents.sourceLoad?.duration ?? player.duration;
  const isPlaying = playbackEvents.playingChange?.isPlaying ?? player.playing;
  const currentVolume = playbackEvents.volumeChange?.volume ?? player.volume;
  const canInteract = interactionPolicy !== 'passive' && source !== null && source !== undefined;
  const safeAspectRatio = isPositiveFiniteNumber(aspectRatio) ? aspectRatio : 16 / 9;
  const safeDuration = isPositiveFiniteNumber(duration) ? duration : 0;
  const safeCurrentTime = clamp(currentTime, 0, safeDuration);

  React.useEffect(() => {
    setVideoPlayerVolume(player, volume);
  }, [player, volume]);

  const togglePlayback = () => {
    if (player.playing) {
      player.pause();
      return;
    }

    player.play();
  };

  const seekToProgress = (locationX: number) => {
    if (progressWidth <= 0 || safeDuration === 0) return;
    setVideoPlayerCurrentTime(player, clamp(locationX / progressWidth, 0, 1) * safeDuration);
  };

  const changeVolume = (difference: number) => {
    setVideoPlayerVolume(player, currentVolume + difference);
  };

  const enterFullscreen = () => {
    void videoRef.current?.enterFullscreen().catch(() => undefined);
  };

  return (
    <View
      bg={theme.semantics.surface.raised}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={1}
      radius="m"
      testID={testID}
      overflow="hidden"
    >
      <View bg={theme.semantics.neutral.surface} style={{ aspectRatio: safeAspectRatio }}>
        <VideoView
          contentFit={contentFit}
          fullscreenOptions={{ enable: true }}
          nativeControls={false}
          onFirstFrameRender={() => setRenderedSource(source ?? null)}
          player={player}
          ref={videoRef}
          style={{ height: '100%', width: '100%' }}
        />
        {poster && renderedSource !== source ? (
          <View
            style={{ bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 }}
            pointerEvents="none"
          >
            <Image
              alt=""
              aspectRatio={safeAspectRatio}
              fit={contentFit === 'fill' ? 'stretch' : contentFit}
              source={poster}
            />
          </View>
        ) : null}
      </View>
      <View gap="s" p="m">
        <Pressable
          accessibilityLabel="Seek video"
          accessibilityRole="adjustable"
          accessibilityValue={{ max: safeDuration, min: 0, now: safeCurrentTime }}
          disabled={!canInteract || safeDuration === 0}
          onLayout={(event) => setProgressWidth(event.nativeEvent.layout.width)}
          onPress={(event) => seekToProgress(event.nativeEvent.locationX)}
        >
          <View
            bg={theme.semantics.neutral.surface}
            borderColor={theme.semantics.neutral.divider}
            borderWidth={1}
            radius="full"
            style={{ height: 8, overflow: 'hidden' }}
          >
            <View
              bg={theme.semantics.action.primary.base}
              style={{
                height: '100%',
                width: `${resolveProgressPercent(safeCurrentTime, safeDuration)}%`,
              }}
            />
          </View>
        </Pressable>
        <View align="center" direction="row" justify="space-between" wrap="nowrap">
          <Text accessibilityLiveRegion="polite" emphasis="muted" variant="caption">
            {formatVideoTime(safeCurrentTime)} / {formatVideoTime(safeDuration)}
          </Text>
          <View align="center" direction="row" gap="xs" wrap="nowrap">
            <IconButton
              disabled={!canInteract}
              icon={{ name: 'play-skip-back' }}
              interactionPolicy={interactionPolicy}
              label="Seek back 10 seconds"
              onPress={() => player.seekBy(-10)}
              size="s"
            />
            <IconButton
              disabled={!canInteract}
              icon={{ name: isPlaying ? 'pause' : 'play' }}
              interactionPolicy={interactionPolicy}
              label={isPlaying ? 'Pause video' : 'Play video'}
              onPress={togglePlayback}
              size="m"
            />
            <IconButton
              disabled={!canInteract}
              icon={{ name: 'play-skip-forward' }}
              interactionPolicy={interactionPolicy}
              label="Seek forward 10 seconds"
              onPress={() => player.seekBy(10)}
              size="s"
            />
          </View>
          <View align="center" direction="row" gap="xs" wrap="nowrap">
            <IconButton
              disabled={!canInteract || currentVolume <= 0}
              icon={{ name: 'volume-low' }}
              interactionPolicy={interactionPolicy}
              label="Lower volume"
              onPress={() => changeVolume(-0.1)}
              size="s"
            />
            <IconButton
              disabled={!canInteract || currentVolume >= 1}
              icon={{ name: 'volume-high' }}
              interactionPolicy={interactionPolicy}
              label="Raise volume"
              onPress={() => changeVolume(0.1)}
              size="s"
            />
            <IconButton
              disabled={!canInteract}
              icon={{ name: 'expand' }}
              interactionPolicy={interactionPolicy}
              label={`Enter fullscreen ${accessibilityLabel}`}
              onPress={enterFullscreen}
              size="s"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

/*** Clamps a finite numeric value to its inclusive playback range. */
function clamp(value: number, minimum: number, maximum: number): number {
  if (!Number.isFinite(value)) return minimum;
  return Math.min(Math.max(value, minimum), maximum);
}

/*** Updates the Expo adapter's private current-time property with a safe playback position. */
function setVideoPlayerCurrentTime(
  player: ReturnType<typeof useVideoPlayer>,
  currentTime: number,
): void {
  player.currentTime = currentTime;
}

/*** Updates the Expo adapter's private volume property with a normalized value. */
function setVideoPlayerVolume(player: ReturnType<typeof useVideoPlayer>, volume: number): void {
  player.volume = clamp(volume, 0, 1);
}

/*** Formats a playback duration in seconds as a readable elapsed-time label. */
function formatVideoTime(value: number): string {
  const totalSeconds = Math.floor(Math.max(0, Number.isFinite(value) ? value : 0));
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const minuteLabel = hours > 0 ? String(minutes).padStart(2, '0') : String(minutes);
  const secondLabel = String(seconds).padStart(2, '0');

  return hours > 0 ? `${hours}:${minuteLabel}:${secondLabel}` : `${minuteLabel}:${secondLabel}`;
}

/*** Identifies finite dimensions and durations that can be used by the playback UI. */
function isPositiveFiniteNumber(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/*** Converts elapsed playback to a percentage suitable for the visual progress track. */
function resolveProgressPercent(currentTime: number, duration: number): number {
  if (duration <= 0) return 0;
  return clamp((currentTime / duration) * 100, 0, 100);
}

/*** Keeps Expo player events synchronized with the themed control surface. */
function useVideoPlayerEvents(player: ReturnType<typeof useVideoPlayer>): VideoPlaybackEvents {
  const [events, setEvents] = React.useState<VideoPlaybackEvents>({
    player: null,
    playingChange: null,
    sourceLoad: null,
    timeUpdate: null,
    volumeChange: null,
  });

  React.useEffect(() => {
    const timeUpdate = player.addListener('timeUpdate', (value) => {
      setEvents((current) => ({ ...current, player, timeUpdate: value }));
    });
    const sourceLoad = player.addListener('sourceLoad', (value) => {
      setEvents((current) => ({ ...current, player, sourceLoad: value }));
    });
    const playingChange = player.addListener('playingChange', (value) => {
      setEvents((current) => ({ ...current, player, playingChange: value }));
    });
    const volumeChange = player.addListener('volumeChange', (value) => {
      setEvents((current) => ({ ...current, player, volumeChange: value }));
    });

    return () => {
      timeUpdate.remove();
      sourceLoad.remove();
      playingChange.remove();
      volumeChange.remove();
    };
  }, [player]);

  return events.player === player ? events : EMPTY_VIDEO_PLAYBACK_EVENTS;
}

interface VideoPlaybackEvents {
  readonly player: ReturnType<typeof useVideoPlayer> | null;
  readonly playingChange: PlayingChangeEventPayload | null;
  readonly sourceLoad: SourceLoadEventPayload | null;
  readonly timeUpdate: TimeUpdateEventPayload | null;
  readonly volumeChange: VolumeChangeEventPayload | null;
}

const EMPTY_VIDEO_PLAYBACK_EVENTS: VideoPlaybackEvents = {
  player: null,
  playingChange: null,
  sourceLoad: null,
  timeUpdate: null,
  volumeChange: null,
};
