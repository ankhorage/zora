/*** Resolves the played fraction in the inclusive range 0..1 from a position and duration. */
export function resolveAudioProgressFraction(currentTime: number, duration: number): number {
  if (!Number.isFinite(currentTime) || !Number.isFinite(duration) || duration <= 0) return 0;
  return Math.max(0, Math.min(1, currentTime / duration));
}
