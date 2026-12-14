import { getLaneIntervalPlacement } from '@ankhorage/grid-view';

import type { GanttTask } from '../../../types/gantt';
import type { GridInteractionItem } from '../../../types/grid-interactions';
import type { TimeGridInterval, TimeGridLane } from '../../../types/time-grid';

/** Maps Gantt intervals to the exact lane placements consumed by the shared TimeGrid. */
export function createGanttInteractionItems({
  editable,
  intervals,
  lanes,
  taskById,
}: {
  readonly editable: boolean;
  readonly intervals: readonly TimeGridInterval[];
  readonly lanes: readonly TimeGridLane[];
  readonly taskById: ReadonlyMap<string, GanttTask>;
}): readonly GridInteractionItem[] {
  return intervals.map((interval) => ({
    ...getLaneIntervalPlacement(lanes, interval),
    readOnly: editable !== true || taskById.get(interval.id)?.editable === false,
  }));
}
