/** Internal playback state and operations consumed by the themed Audio controls. */
export interface AudioController {
  readonly currentTime: number;
  readonly duration: number;
  readonly isLoaded: boolean;
  readonly playing: boolean;
  readonly volume: number;
  pause(): void;
  play(): void;
  seekTo(seconds: number): Promise<void>;
  setVolume(volume: number): void;
}
