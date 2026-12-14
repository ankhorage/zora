import type { PlannerFilter, PlannerGroupBy, PlannerWorkItem } from '../../../types/planner';

export interface PlannerGroup {
  readonly id: string;
  readonly items: readonly PlannerWorkItem[];
  readonly label: string;
}

/** Filters caller-owned work items and preserves their order inside semantic presentation groups. */
export function createPlannerPresentation({
  filter,
  groupBy = 'scheduled',
  items,
}: {
  readonly items: readonly PlannerWorkItem[];
  readonly filter?: PlannerFilter;
  readonly groupBy?: PlannerGroupBy;
}): readonly PlannerGroup[] {
  const groups = new Map<string, PlannerWorkItem[]>();
  items
    .filter((item) => matchesFilter(item, filter))
    .forEach((item) => {
      const group = resolveGroup(item, groupBy);
      groups.set(group.id, [...(groups.get(group.id) ?? []), item]);
    });
  return [...groups.entries()].map(([id, groupedItems]) => ({
    id,
    items: groupedItems,
    label: id,
  }));
}

/** Applies only explicit serializable filter criteria, so omitted fields retain their caller meaning. */
function matchesFilter(item: PlannerWorkItem, filter: PlannerFilter | undefined): boolean {
  if (filter === undefined) return true;
  if (filter.scheduled !== undefined && (item.schedule !== undefined) !== filter.scheduled)
    return false;
  if (filter.assigneeIds !== undefined && !filter.assigneeIds.includes(item.assigneeId ?? ''))
    return false;
  if (filter.priorities !== undefined && !filter.priorities.includes(item.priority ?? 'none'))
    return false;
  return filter.statuses === undefined || filter.statuses.includes(item.status ?? '');
}

/** Gives each supported grouping a stable fallback label for unassigned or unspecified work. */
function resolveGroup(item: PlannerWorkItem, groupBy: PlannerGroupBy): { readonly id: string } {
  switch (groupBy) {
    case 'assignee':
      return { id: item.assigneeId ?? 'Unassigned' };
    case 'priority':
      return { id: item.priority ?? 'none' };
    case 'status':
      return { id: item.status ?? 'Unspecified' };
    case 'scheduled':
    default:
      return { id: item.schedule === undefined ? 'Backlog' : 'Scheduled' };
  }
}
