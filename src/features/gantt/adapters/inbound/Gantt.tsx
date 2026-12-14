import React from 'react';
import { View as NativeView, useWindowDimensions } from 'react-native';

import type { GridViewport } from '@ankhorage/grid-view';

import type { GanttProps, GanttTask, GanttTaskRange } from '../../../../types/gantt';
import type {
  GridInteractionIntent,
  GridInteractionItem,
} from '../../../../types/grid-interactions';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { Button } from '../../../button/public';
import { GridInteractions } from '../../../grid-interactions/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { TimeGrid } from '../../../time-grid/public';
import { Text } from '../../../typography/public';
import { createGanttRows } from '../../application/createGanttRows';
import { createGanttTimeline } from '../../application/createGanttTimeline';

const ROW_HEIGHT = 48;
const MINIMUM_HEIGHT = 192;
const MINIMUM_WIDTH = 320;

/*** Composes controlled hierarchical tasks over the shared TimeGrid and GridView foundations. */
export const Gantt = withZoraThemeScope(GanttInner);

/*** Maps serializable Gantt state and controlled interaction proposals into shared grid presentation. */
function GanttInner({
  currentDate,
  defaultExpandedTaskIds = [],
  editable = false,
  expandedTaskIds: controlledExpandedTaskIds,
  interactionPolicy,
  nonWorkingDays,
  onExpandedTaskIdsChange,
  onTaskMove,
  onTaskResize,
  scale = 'day',
  tasks,
  testID,
}: GanttProps) {
  const { height: windowHeight, width: windowWidth } = useWindowDimensions();
  const [uncontrolledExpandedTaskIds, setUncontrolledExpandedTaskIds] =
    React.useState(defaultExpandedTaskIds);
  const expandedTaskIds = controlledExpandedTaskIds ?? uncontrolledExpandedTaskIds;
  const rows = React.useMemo(
    () => createGanttRows(tasks, expandedTaskIds),
    [expandedTaskIds, tasks],
  );
  const timeline = React.useMemo(
    () => createGanttTimeline({ currentDate, nonWorkingDays, rows, scale }),
    [currentDate, nonWorkingDays, rows, scale],
  );
  const width = Math.max(MINIMUM_WIDTH, windowWidth || MINIMUM_WIDTH);
  const height = Math.max(
    MINIMUM_HEIGHT,
    Math.min(windowHeight || MINIMUM_HEIGHT, rows.length * ROW_HEIGHT),
  );
  const lanes = React.useMemo(
    () => rows.map(({ task }) => ({ height: ROW_HEIGHT, id: task.id })),
    [rows],
  );
  const taskById = React.useMemo(() => new Map(tasks.map((task) => [task.id, task])), [tasks]);
  const rowIndexByTaskId = React.useMemo(
    () => new Map(rows.map(({ task }, index) => [task.id, index])),
    [rows],
  );
  const interactionItems = React.useMemo<readonly GridInteractionItem[]>(
    () =>
      timeline.intervals.map((interval) => ({
        height: ROW_HEIGHT,
        id: interval.id,
        readOnly: editable !== true || taskById.get(interval.id)?.editable === false,
        width: interval.extent,
        x: interval.start,
        y: rowIndexByTaskId.get(interval.id) ?? 0,
      })),
    [editable, rowIndexByTaskId, taskById, timeline.intervals],
  );
  const [viewport, setViewport] = React.useState<GridViewport>(() => ({
    height,
    offsetX: 0,
    offsetY: 0,
    pixelsPerUnitX: 1,
    pixelsPerUnitY: 1,
    width,
  }));
  const handleViewportChange = React.useCallback((next: GridViewport) => setViewport(next), []);
  const setExpanded = React.useCallback(
    (next: readonly string[]) => {
      if (controlledExpandedTaskIds === undefined) setUncontrolledExpandedTaskIds(next);
      onExpandedTaskIdsChange?.({ expandedTaskIds: next });
    },
    [controlledExpandedTaskIds, onExpandedTaskIdsChange],
  );
  const toggleGroup = React.useCallback(
    (taskId: string) => {
      const next = expandedTaskIds.includes(taskId)
        ? expandedTaskIds.filter((id) => id !== taskId)
        : [...expandedTaskIds, taskId];
      setExpanded(next);
    },
    [expandedTaskIds, setExpanded],
  );
  const handleIntent = React.useCallback(
    (intent: GridInteractionIntent) => {
      if (intent.rects === undefined || (intent.type !== 'move' && intent.type !== 'resize'))
        return;
      intent.rects.forEach((rect) => {
        const task = taskById.get(rect.id);
        if (task === undefined) return;
        const range = createRangeFromRect(rect.x, rect.width, timeline);
        if (intent.type === 'move') onTaskMove?.({ range, taskId: task.id });
        else onTaskResize?.({ range, taskId: task.id });
      });
    },
    [onTaskMove, onTaskResize, taskById, timeline],
  );
  const renderWorldLayer = React.useCallback(
    (layer: GridWorldLayerContext) => (
      <GanttWorldLayer
        currentDateOffset={timeline.currentDateOffset}
        intervals={timeline.intervals}
        layer={layer}
        nonWorkingOffsets={timeline.nonWorkingOffsets}
        rowIndexByTaskId={rowIndexByTaskId}
        taskById={taskById}
      />
    ),
    [rowIndexByTaskId, taskById, timeline],
  );

  return (
    <GridInteractions
      interactionPolicy={editable ? interactionPolicy : 'passive'}
      items={interactionItems}
      selectedIds={[]}
      testID={testID === undefined ? undefined : `${testID}-interactions`}
      viewport={viewport}
      onIntent={handleIntent}
    >
      <TimeGrid
        contentWidth={timeline.contentWidth}
        height={height}
        intervals={timeline.intervals}
        lanes={lanes}
        renderInterval={(interval) => {
          const task = taskById.get(interval.id);
          return task === undefined ? null : <GanttTaskBar task={task} />;
        }}
        renderLaneLabel={(lane) => {
          const row = rows.find(({ task }) => task.id === lane.id);
          if (row === undefined) return null;
          const hasChildren = tasks.some((task) => task.parentId === row.task.id);
          return (
            <View
              align="center"
              direction="row"
              gap="xxs"
              style={{ height: ROW_HEIGHT, paddingLeft: row.depth * 16 }}
            >
              {hasChildren ? (
                <Button
                  interactionPolicy={interactionPolicy}
                  size="s"
                  variant="ghost"
                  onPress={() => toggleGroup(row.task.id)}
                >
                  {expandedTaskIds.includes(row.task.id) ? '−' : '+'}
                </Button>
              ) : null}
              <Text
                numberOfLines={1}
                variant="caption"
                weight={hasChildren ? 'semiBold' : 'regular'}
              >
                {row.task.title}
              </Text>
            </View>
          );
        }}
        renderWorldLayer={renderWorldLayer}
        testID={testID}
        viewportControls="hidden"
        width={width}
        onViewportChange={handleViewportChange}
      />
    </GridInteractions>
  );
}

/*** Renders one semantic task bar, including a progress treatment or milestone marker. */
function GanttTaskBar({ task }: { readonly task: GanttTask }) {
  const { theme } = useZoraTheme();
  if (task.milestone === true) {
    return (
      <View align="center" justify="center" style={{ flex: 1 }}>
        <Text accessibilityLabel={`${task.title} milestone`} color="primary">
          ◆
        </Text>
      </View>
    );
  }
  const progress = Math.max(0, Math.min(1, task.progress ?? 0));
  return (
    <View
      accessibilityLabel={`${task.title}, ${Math.round(progress * 100)} percent complete`}
      bg={theme.semantics.action.primary.softBg}
      borderColor={theme.semantics.action.primary.base}
      borderWidth={1}
      radius="s"
      style={{ flex: 1, overflow: 'hidden' }}
    >
      <View
        bg={theme.semantics.action.primary.base}
        style={{ height: '100%', width: `${progress * 100}%` }}
      />
      <Text numberOfLines={1} style={{ left: 6, position: 'absolute', top: 4 }} variant="caption">
        {task.title}
      </Text>
    </View>
  );
}

/*** Draws non-working columns, current date, and dependency connectors behind task intervals. */
function GanttWorldLayer({
  currentDateOffset,
  intervals,
  layer,
  nonWorkingOffsets,
  rowIndexByTaskId,
  taskById,
}: {
  readonly currentDateOffset: number | undefined;
  readonly intervals: readonly {
    readonly extent: number;
    readonly id: string;
    readonly start: number;
  }[];
  readonly layer: GridWorldLayerContext;
  readonly nonWorkingOffsets: readonly number[];
  readonly rowIndexByTaskId: ReadonlyMap<string, number>;
  readonly taskById: ReadonlyMap<string, GanttTask>;
}) {
  const intervalByTaskId = new Map(intervals.map((interval) => [interval.id, interval]));
  return (
    <>
      {nonWorkingOffsets.map((offset) => (
        <NativeView
          key={`non-working-${offset}`}
          pointerEvents="none"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.05)',
            height: layer.height,
            left: layer.origin.x + offset * layer.pixelsPerUnitX,
            position: 'absolute',
            top: layer.origin.y,
            width: layer.pixelsPerUnitX,
          }}
        />
      ))}
      {currentDateOffset === undefined ? null : (
        <NativeView
          pointerEvents="none"
          style={{
            backgroundColor: '#d92d20',
            height: layer.height,
            left: layer.origin.x + currentDateOffset * layer.pixelsPerUnitX,
            position: 'absolute',
            top: layer.origin.y,
            width: 2,
          }}
        />
      )}
      {intervals.flatMap((interval) =>
        createDependencyLines(interval, intervalByTaskId, rowIndexByTaskId, taskById, layer),
      )}
    </>
  );
}

/*** Creates visual dependency connectors only when both visible task endpoints are present. */
function createDependencyLines(
  interval: { readonly extent: number; readonly id: string; readonly start: number },
  intervalByTaskId: ReadonlyMap<
    string,
    { readonly extent: number; readonly id: string; readonly start: number }
  >,
  rowIndexByTaskId: ReadonlyMap<string, number>,
  taskById: ReadonlyMap<string, GanttTask>,
  layer: GridWorldLayerContext,
): readonly React.ReactNode[] {
  const task = taskById.get(interval.id);
  const targetRow = rowIndexByTaskId.get(interval.id);
  if (task === undefined || targetRow === undefined) return [];
  return (task.dependencyIds ?? []).flatMap((dependencyId) => {
    const dependency = intervalByTaskId.get(dependencyId);
    const sourceRow = rowIndexByTaskId.get(dependencyId);
    if (dependency === undefined || sourceRow === undefined) return [];
    const sourceX = layer.origin.x + (dependency.start + dependency.extent) * layer.pixelsPerUnitX;
    const targetX = layer.origin.x + interval.start * layer.pixelsPerUnitX;
    const top = layer.origin.y + Math.min(sourceRow, targetRow) * ROW_HEIGHT + ROW_HEIGHT / 2;
    return [
      <NativeView
        key={`${dependencyId}-${interval.id}`}
        pointerEvents="none"
        style={{
          backgroundColor: '#667085',
          height: Math.max(1, Math.abs(targetRow - sourceRow) * ROW_HEIGHT),
          left: sourceX,
          position: 'absolute',
          top,
          width: Math.max(1, targetX - sourceX),
        }}
      />,
    ];
  });
}

/*** Converts a controlled GridInteractions world rectangle back into one canonical serialized range. */
function createRangeFromRect(
  start: number,
  extent: number,
  timeline: ReturnType<typeof createGanttTimeline>,
): GanttTaskRange {
  return {
    end: new Date(
      timeline.originMilliseconds + (start + extent) * timeline.unitMilliseconds,
    ).toISOString() as GanttTaskRange['start'],
    start: new Date(
      timeline.originMilliseconds + start * timeline.unitMilliseconds,
    ).toISOString() as GanttTaskRange['start'],
  };
}
