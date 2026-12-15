/*** Snaps a raw grid minute to the visible Scheduler slot origin. */
export function snapSchedulerMinute(
  minute: number,
  visibleStartMinute: number,
  slotMinutes: number,
): number {
  return visibleStartMinute + Math.round((minute - visibleStartMinute) / slotMinutes) * slotMinutes;
}
