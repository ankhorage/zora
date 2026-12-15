import type { PlannerScheduleProposalEvent } from '../../../types/planner';
import type { SchedulerCreateEvent } from '../../../types/scheduler';

/*** Maps one Scheduler destination proposal into Planner's caller-persisted scheduling proposal. */
export function createPlannerScheduleProposal({
  destination,
  workItemId,
}: {
  readonly destination: SchedulerCreateEvent;
  readonly workItemId: string;
}): PlannerScheduleProposalEvent {
  return {
    ...(destination.resourceId === undefined ? {} : { resourceIds: [destination.resourceId] }),
    schedule: destination.range,
    workItemId,
  };
}
