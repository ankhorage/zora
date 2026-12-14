import type { GanttTask } from '../../../types/gantt';

interface GanttConnectorEndpoint {
  readonly extent: number;
  readonly id: string;
  readonly start: number;
}

interface GanttConnectorPlacement {
  readonly height: number;
  readonly id: string;
  readonly y: number;
}

export interface GanttDependencyConnector {
  readonly arrowDirection: 'left' | 'right';
  readonly id: string;
  readonly segments: readonly GanttDependencyConnectorSegment[];
}

interface GanttDependencyConnectorSegment {
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
}

const CONNECTOR_GUTTER_PIXELS = 12;

/** Maps visible dependency endpoints to elbow connectors, including target-before-source routes. */
export function createGanttDependencyConnectors({
  intervals,
  layer,
  placements,
  taskById,
}: {
  readonly intervals: readonly GanttConnectorEndpoint[];
  readonly layer: {
    readonly origin: { readonly x: number; readonly y: number };
    readonly pixelsPerUnitX: number;
    readonly pixelsPerUnitY: number;
  };
  readonly placements: readonly GanttConnectorPlacement[];
  readonly taskById: ReadonlyMap<string, GanttTask>;
}): readonly GanttDependencyConnector[] {
  const intervalById = new Map(intervals.map((interval) => [interval.id, interval]));
  const placementById = new Map(placements.map((placement) => [placement.id, placement]));

  return intervals.flatMap((target) => {
    const targetTask = taskById.get(target.id);
    const targetPlacement = placementById.get(target.id);
    if (targetTask === undefined || targetPlacement === undefined) return [];

    return (targetTask.dependencyIds ?? []).flatMap((sourceId) => {
      const source = intervalById.get(sourceId);
      const sourcePlacement = placementById.get(sourceId);
      if (source === undefined || sourcePlacement === undefined) return [];

      const sourceX = layer.origin.x + (source.start + source.extent) * layer.pixelsPerUnitX;
      const targetX = layer.origin.x + target.start * layer.pixelsPerUnitX;
      const sourceY =
        layer.origin.y + (sourcePlacement.y + sourcePlacement.height / 2) * layer.pixelsPerUnitY;
      const targetY =
        layer.origin.y + (targetPlacement.y + targetPlacement.height / 2) * layer.pixelsPerUnitY;
      const routesBackward = sourceX + CONNECTOR_GUTTER_PIXELS >= targetX;
      const gutterX = routesBackward
        ? Math.max(sourceX, targetX) + CONNECTOR_GUTTER_PIXELS
        : sourceX + CONNECTOR_GUTTER_PIXELS;

      return [
        {
          arrowDirection: routesBackward ? 'left' : 'right',
          id: `${sourceId}-${target.id}`,
          segments: [
            { fromX: sourceX, fromY: sourceY, toX: gutterX, toY: sourceY },
            { fromX: gutterX, fromY: sourceY, toX: gutterX, toY: targetY },
            { fromX: gutterX, fromY: targetY, toX: targetX, toY: targetY },
          ],
        },
      ];
    });
  });
}
