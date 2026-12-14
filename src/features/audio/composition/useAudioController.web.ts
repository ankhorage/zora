import React from 'react';

import type { AudioProps } from '../../../types/audio';

import type { AudioController } from './AudioController';

interface ExpoAudioPlayer {
  readonly currentTime: number;
  readonly duration: number;
  readonly isLoaded: boolean;
  readonly playing: boolean;
  volume: number;
  pause(): void;
  play(): void;
  remove(): void;
  seekTo(seconds: number): Promise<void>;
}

interface ExpoAudioModule {
  createAudioPlayer(
    source: AudioProps['source'],
    options: { readonly updateInterval: number },
  ): ExpoAudioPlayer;
}

const UNAVAILABLE_AUDIO_CONTROLLER: AudioController = {
  currentTime: 0,
  duration: 0,
  isLoaded: false,
  pause: () => undefined,
  play: () => undefined,
  playing: false,
  seekTo: () => Promise.resolve(),
  setVolume: () => undefined,
  volume: 1,
};

/** Applies the requested volume through Expo Audio's mutable web player boundary. */
function setWebAudioPlayerVolume(player: ExpoAudioPlayer, volume: number): void {
  player.volume = volume;
}

/** Connects web Audio controls to Expo Audio after the SSR-safe client boundary mounts. */
export function useAudioController(source: AudioProps['source']): AudioController {
  const [player, setPlayer] = React.useState<ExpoAudioPlayer | null>(null);
  const [state, setState] = React.useState<AudioController>(UNAVAILABLE_AUDIO_CONTROLLER);

  React.useEffect(() => {
    let active = true;
    let resolvedPlayer: ExpoAudioPlayer | null = null;
    let timer: null | ReturnType<typeof setInterval> = null;

    /** Publishes the latest lightweight Expo Audio player state. */
    const publish = () => {
      const activePlayer = resolvedPlayer;
      if (!activePlayer || !active) return;
      setState((current) => ({
        ...current,
        currentTime: activePlayer.currentTime,
        duration: activePlayer.duration,
        isLoaded: activePlayer.isLoaded,
        playing: activePlayer.playing,
        volume: activePlayer.volume,
      }));
    };

    /** Loads Expo Audio only after hydration, preserving a safe web module entrypoint. */
    const load = async () => {
      const expoAudio = (await import('expo-audio')) as ExpoAudioModule;
      if (!active) return;
      resolvedPlayer = expoAudio.createAudioPlayer(source, { updateInterval: 250 });
      setPlayer(resolvedPlayer);
      publish();
      timer = setInterval(publish, 250);
    };

    void load();

    return () => {
      active = false;
      if (timer) clearInterval(timer);
      resolvedPlayer?.remove();
      setPlayer(null);
      setState(UNAVAILABLE_AUDIO_CONTROLLER);
    };
  }, [source]);

  return {
    ...state,
    pause: () => {
      player?.pause();
      setState((current) => ({ ...current, playing: false }));
    },
    play: () => {
      player?.play();
      setState((current) => ({ ...current, playing: true }));
    },
    seekTo: async (seconds) => {
      await player?.seekTo(seconds);
      setState((current) => ({ ...current, currentTime: seconds }));
    },
    setVolume: (volume) => {
      if (player) setWebAudioPlayerVolume(player, volume);
      setState((current) => ({ ...current, volume }));
    },
  };
}
