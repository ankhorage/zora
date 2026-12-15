import type { SchedulerBacklogDropEvent } from '../../../types/scheduler';
import type { TemporalDate, TemporalTimeZone } from '../../../types/temporal';

import { createTimedRange } from './createTimedRange';
import { snapSchedulerMinute } from './snapSchedulerMinute';

/*** Creates a bounded serializable Scheduler destination for one released Planner backlog item. */
export function createSchedulerBacklogDrop({
  date,
  dropPointY,
  resourceId,
  slotMinutes,
  timeZone,
  visibleEndMinute,
  visibleStartMinute,
  workItemId,
}: {
  readonly date: TemporalDate;
  readonly dropPointY: number;
  readonly slotMinutes: number;
  readonly timeZone: TemporalTimeZone;
  readonly visibleEndMinute: number;
  readonly visibleStartMinute: number;
  readonly workItemId: string;
  readonly resourceId?: string;
}): SchedulerBacklogDropEvent | undefined {
  const startMinute = Math.max(
    visibleStartMinute,
    Math.min(
      visibleEndMinute - slotMinutes,
      snapSchedulerMinute(dropPointY, visibleStartMinute, slotMinutes),
    ),
  );
  const range = createTimedRange(date, startMinute, startMinute + slotMinutes, timeZone);
  return range === undefined ? undefined : { range, resourceId, workItemId };
}
