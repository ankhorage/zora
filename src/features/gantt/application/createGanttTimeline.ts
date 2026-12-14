import { parseIso8601Duration, toIso8601DurationMilliseconds } from '@ankhorage/utility/date';

import type { GanttScale, GanttTask, GanttWeekday } from '../../../types/gantt';
import type { TimeGridInterval } from '../../../types/time-grid';

const DAY_MILLISECONDS = 24 * 60 * 60_000;

/** The world coordinates and visual markers consumed by Gantt's shared TimeGrid composition. */
export interface GanttTimeline {
  readonly contentWidth: number;
  readonly currentDateOffset: number | undefined;
  readonly intervals: readonly TimeGridInterval[];
  readonly nonWorkingOffsets: readonly number[];
  readonly originMilliseconds: number;
  readonly unitMilliseconds: number;
}

/** Converts visible task intervals into one shared GridView time axis without owning a grid engine. */
export function createGanttTimeline({
  currentDate,
  nonWorkingDays = [0, 6],
  rows,
  scale = 'day',
}: {
  readonly currentDate: string | undefined;
  readonly rows: readonly { readonly task: GanttTask }[];
  readonly nonWorkingDays?: readonly GanttWeekday[];
  readonly scale?: GanttScale;
}): GanttTimeline {
  const unitMilliseconds = resolveScaleMilliseconds(scale);
  const taskRanges = rows.flatMap((row) => {
    const start = Date.parse(row.task.range.start);
    const end = resolveTaskEndMilliseconds(row.task);
    return Number.isFinite(start) && end !== undefined && end >= start
      ? [{ end, start, task: row.task }]
      : [];
  });
  const currentMilliseconds = currentDate === undefined ? undefined : Date.parse(currentDate);
  const validCurrentMilliseconds =
    currentMilliseconds !== undefined && Number.isFinite(currentMilliseconds)
      ? currentMilliseconds
      : undefined;
  const originMilliseconds = Math.min(
    ...taskRanges.map((range) => range.start),
    validCurrentMilliseconds ?? Number.POSITIVE_INFINITY,
    Date.now(),
  );
  const resolvedOrigin = Number.isFinite(originMilliseconds) ? originMilliseconds : Date.now();
  const intervals = taskRanges.map(({ end, start, task }) => ({
    extent: Math.max(task.milestone === true ? 0 : 1, (end - start) / unitMilliseconds),
    id: task.id,
    laneId: task.id,
    start: (start - resolvedOrigin) / unitMilliseconds,
  }));
  const furthestOffset = Math.max(
    1,
    ...intervals.map((interval) => interval.start + interval.extent),
    validCurrentMilliseconds !== undefined
      ? (validCurrentMilliseconds - resolvedOrigin) / unitMilliseconds
      : 0,
  );
  return {
    contentWidth: Math.ceil(furthestOffset + 2),
    currentDateOffset:
      validCurrentMilliseconds === undefined
        ? undefined
        : (validCurrentMilliseconds - resolvedOrigin) / unitMilliseconds,
    intervals,
    nonWorkingOffsets: createNonWorkingOffsets(
      resolvedOrigin,
      Math.ceil(furthestOffset + 2),
      nonWorkingDays,
      unitMilliseconds,
    ),
    originMilliseconds: resolvedOrigin,
    unitMilliseconds,
  };
}

/** Keeps Gantt scale selection explicit while retaining one numeric GridView world. */
function resolveScaleMilliseconds(scale: GanttScale): number {
  switch (scale) {
    case 'hour':
      return 60 * 60_000;
    case 'week':
      return 7 * DAY_MILLISECONDS;
    case 'month':
      return 30 * DAY_MILLISECONDS;
    case 'quarter':
      return 91 * DAY_MILLISECONDS;
    case 'year':
      return 365 * DAY_MILLISECONDS;
    case 'day':
    default:
      return DAY_MILLISECONDS;
  }
}

/** Resolves an exclusive end from either caller-supported range shape. */
function resolveTaskEndMilliseconds(task: GanttTask): number | undefined {
  if (task.range.end !== undefined) {
    const end = Date.parse(task.range.end);
    return Number.isFinite(end) ? end : undefined;
  }
  const start = Date.parse(task.range.start);
  const duration = parseIso8601Duration(task.range.duration);
  const milliseconds = duration === null ? undefined : toIso8601DurationMilliseconds(duration);
  return Number.isFinite(start) && milliseconds !== null && milliseconds !== undefined
    ? start + milliseconds
    : undefined;
}

/** Marks weekday columns in the same numeric coordinate system as the task bars. */
function createNonWorkingOffsets(
  originMilliseconds: number,
  extent: number,
  nonWorkingDays: readonly GanttWeekday[],
  unitMilliseconds: number,
): readonly number[] {
  if (unitMilliseconds !== DAY_MILLISECONDS) return [];
  return Array.from({ length: extent }, (_, offset) => offset).filter((offset) =>
    nonWorkingDays.includes(
      new Date(originMilliseconds + offset * unitMilliseconds).getUTCDay() as GanttWeekday,
    ),
  );
}
