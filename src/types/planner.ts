import type { ZoraBaseProps } from './base';
import type { GridInteractionExternalDrag } from './grid-interactions';
import type { TemporalDate, TemporalDuration, TemporalRange } from './temporal';

export type PlannerGroupBy = 'assignee' | 'priority' | 'scheduled' | 'status';
export type PlannerPriority = 'critical' | 'high' | 'low' | 'medium' | 'none';

/** A portable work item that may remain in a backlog or carry a caller-owned temporal schedule. */
export interface PlannerWorkItem {
  readonly id: string;
  readonly title: string;
  readonly assigneeId?: string;
  readonly dueDate?: TemporalDate;
  readonly estimate?: TemporalDuration;
  readonly priority?: PlannerPriority;
  readonly resourceIds?: readonly string[];
  readonly schedule?: TemporalRange;
  readonly status?: string;
}

/** Serializable filter applied before the Planner derives its visible groups. */
export interface PlannerFilter {
  readonly assigneeIds?: readonly string[];
  readonly priorities?: readonly PlannerPriority[];
  readonly scheduled?: boolean;
  readonly statuses?: readonly string[];
}

/** A caller-supplied target used when Planner proposes scheduling a backlog item. */
export interface PlannerSchedulingTarget {
  readonly range: TemporalRange;
  readonly resourceIds?: readonly string[];
}

/** Serializable controlled selection proposal. */
export interface PlannerSelectedWorkItemIdsChangeEvent {
  readonly selectedWorkItemIds: readonly string[];
}

/** Serializable proposal; the owner persists it before it appears in the controlled `items` input. */
export interface PlannerScheduleProposalEvent {
  readonly schedule: TemporalRange;
  readonly workItemId: string;
  readonly resourceIds?: readonly string[];
}

/** Serializable direct-manifest Planner configuration. */
export interface PlannerManifestProps {
  readonly items: readonly PlannerWorkItem[];
  readonly filter?: PlannerFilter;
  readonly groupBy?: PlannerGroupBy;
  readonly schedulingTarget?: PlannerSchedulingTarget;
  readonly selectedWorkItemIds?: readonly string[];
}

/** Code API for a controlled Planner/backlog presentation. */
export interface PlannerProps extends ZoraBaseProps, PlannerManifestProps {
  readonly onBacklogDrag?: (drag: GridInteractionExternalDrag) => void;
  readonly onScheduleProposal?: (event: PlannerScheduleProposalEvent) => void;
  readonly onSelectedWorkItemIdsChange?: (event: PlannerSelectedWorkItemIdsChangeEvent) => void;
}
