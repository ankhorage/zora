import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

import type { AudioProps } from '../../../types/audio';

import type { AudioController } from './AudioController';

/** Applies the requested volume through Expo Audio's mutable player boundary. */
function setAudioPlayerVolume(player: { volume: number }, volume: number): void {
  player.volume = volume;
}

/** Connects native Audio controls to the lifecycle-managed Expo Audio player. */
export function useAudioController(source: AudioProps['source']): AudioController {
  const player = useAudioPlayer(source, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);

  return {
    currentTime: status.currentTime,
    duration: status.duration || player.duration,
    isLoaded: status.isLoaded,
    pause: () => player.pause(),
    play: () => player.play(),
    playing: status.playing,
    seekTo: (seconds) => player.seekTo(seconds),
    setVolume: (volume) => setAudioPlayerVolume(player, volume),
    volume: player.volume,
  };
}
