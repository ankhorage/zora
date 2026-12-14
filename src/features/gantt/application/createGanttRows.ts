import type { GanttTask } from '../../../types/gantt';

/** A visible Gantt task row and its hierarchy depth. */
export interface GanttRow {
  readonly depth: number;
  readonly task: GanttTask;
}

/** Resolves visible task rows from caller-owned hierarchy and expansion state. */
export function createGanttRows(
  tasks: readonly GanttTask[],
  expandedTaskIds: readonly string[],
): readonly GanttRow[] {
  const childrenByParentId = new Map<string | undefined, GanttTask[]>();
  const knownIds = new Set(tasks.map((task) => task.id));
  const expandedIds = new Set(expandedTaskIds);
  tasks.forEach((task) => {
    const parentId =
      task.parentId !== undefined && knownIds.has(task.parentId) ? task.parentId : undefined;
    const children = childrenByParentId.get(parentId) ?? [];
    childrenByParentId.set(parentId, [...children, task]);
  });
  return createRows(childrenByParentId, undefined, expandedIds, 0);
}

/** Visits only expanded groups, preserving the caller's task order for each sibling collection. */
function createRows(
  childrenByParentId: ReadonlyMap<string | undefined, readonly GanttTask[]>,
  parentId: string | undefined,
  expandedIds: ReadonlySet<string>,
  depth: number,
): readonly GanttRow[] {
  return (childrenByParentId.get(parentId) ?? []).flatMap((task) => {
    const children = childrenByParentId.get(task.id) ?? [];
    const descendants =
      children.length > 0 && expandedIds.has(task.id)
        ? createRows(childrenByParentId, task.id, expandedIds, depth + 1)
        : [];
    return [{ depth, task }, ...descendants];
  });
}
