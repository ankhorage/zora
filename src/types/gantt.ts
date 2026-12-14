import type { GridResizeHandle } from '@ankhorage/grid-view';

import type { ZoraBaseProps } from './base';
import type { TemporalDuration, TemporalInstant } from './temporal';

export type GanttScale = 'day' | 'hour' | 'month' | 'quarter' | 'week' | 'year';
export type GanttWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** A task interval uses one exclusive end representation at the serializable UI boundary. */
export type GanttTaskRange =
  | { readonly duration: TemporalDuration; readonly start: TemporalInstant; readonly end?: never }
  | { readonly end: TemporalInstant; readonly start: TemporalInstant; readonly duration?: never };

/** A portable task rendered by the hierarchical Gantt task list and timeline. */
export interface GanttTask {
  readonly id: string;
  readonly range: GanttTaskRange;
  readonly title: string;
  readonly dependencyIds?: readonly string[];
  readonly editable?: boolean;
  readonly milestone?: boolean;
  readonly parentId?: string;
  readonly progress?: number;
}

/** Serializable controlled task movement proposal. */
export interface GanttTaskMoveEvent {
  readonly range: GanttTaskRange;
  readonly taskId: string;
}

/** Serializable controlled task duration proposal. */
export interface GanttTaskResizeEvent {
  readonly range: GanttTaskRange;
  readonly taskId: string;
}

/** Serializable controlled group-expansion proposal. */
export interface GanttExpandedTaskIdsChangeEvent {
  readonly expandedTaskIds: readonly string[];
}

/** Serializable controlled task-selection proposal. */
export interface GanttSelectedTaskIdsChangeEvent {
  readonly selectedTaskIds: readonly string[];
}

/** Serializable direct-manifest Gantt configuration. */
export interface GanttManifestProps {
  readonly tasks: readonly GanttTask[];
  readonly currentDate?: TemporalInstant;
  readonly expandedTaskIds?: readonly string[];
  readonly nonWorkingDays?: readonly GanttWeekday[];
  readonly scale?: GanttScale;
  readonly selectedTaskIds?: readonly string[];
}

/** Code API for a controlled, editable hierarchical Gantt presentation. */
export interface GanttProps extends ZoraBaseProps, GanttManifestProps {
  readonly defaultExpandedTaskIds?: readonly string[];
  readonly editable?: boolean;
  /** Uses the shared GridInteractions resize edge when a task is selected. */
  readonly resizeHandle?: GridResizeHandle;
  readonly onExpandedTaskIdsChange?: (event: GanttExpandedTaskIdsChangeEvent) => void;
  readonly onSelectedTaskIdsChange?: (event: GanttSelectedTaskIdsChangeEvent) => void;
  readonly onTaskMove?: (event: GanttTaskMoveEvent) => void;
  readonly onTaskResize?: (event: GanttTaskResizeEvent) => void;
}
