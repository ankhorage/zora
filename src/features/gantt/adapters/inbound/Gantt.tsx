import React from 'react';
import { View as NativeView, useWindowDimensions } from 'react-native';

import type { GridViewport } from '@ankhorage/grid-view';

import type { GanttProps, GanttTask, GanttTaskRange } from '../../../../types/gantt';
import type { GridInteractionIntent } from '../../../../types/grid-interactions';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { Button } from '../../../button/public';
import { GridInteractions } from '../../../grid-interactions/public';
import { GridRuler } from '../../../grid-rulers/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { TimeGrid } from '../../../time-grid/public';
import { Text } from '../../../typography/public';
import { createGanttDependencyConnectors } from '../../application/createGanttDependencyConnectors';
import { createGanttInteractionItems } from '../../application/createGanttInteractionItems';
import { createGanttRows } from '../../application/createGanttRows';
import {
  createGanttTimeline,
  formatGanttTimelineLabel,
} from '../../application/createGanttTimeline';

const ROW_HEIGHT = 48;
const TASK_LIST_WIDTH = 240;
const TIME_AXIS_HEIGHT = 28;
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
  onSelectedTaskIdsChange,
  onTaskMove,
  onTaskResize,
  resizeHandle,
  scale = 'day',
  selectedTaskIds = [],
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
  const timelineWidth = Math.max(1, width - TASK_LIST_WIDTH);
  const height = Math.max(
    MINIMUM_HEIGHT,
    Math.min(windowHeight || MINIMUM_HEIGHT, rows.length * ROW_HEIGHT),
  );
  const lanes = React.useMemo(
    () => rows.map(({ task }) => ({ height: ROW_HEIGHT / timeline.pixelsPerUnit, id: task.id })),
    [rows, timeline.pixelsPerUnit],
  );
  const taskById = React.useMemo(() => new Map(tasks.map((task) => [task.id, task])), [tasks]);
  const interactionItems = React.useMemo(
    () => createGanttInteractionItems({ editable, intervals: timeline.intervals, lanes, taskById }),
    [editable, lanes, taskById, timeline.intervals],
  );
  const [viewport, setViewport] = React.useState<GridViewport>(() => ({
    height,
    offsetX: 0,
    offsetY: 0,
    pixelsPerUnitX: timeline.pixelsPerUnit,
    pixelsPerUnitY: timeline.pixelsPerUnit,
    width: timelineWidth,
  }));
  const handleViewportChange = React.useCallback((next: GridViewport) => setViewport(next), []);
  const timelineViewport = React.useMemo(
    () => ({
      ...viewport,
      height,
      pixelsPerUnitX: timeline.pixelsPerUnit,
      pixelsPerUnitY: timeline.pixelsPerUnit,
      width: timelineWidth,
    }),
    [height, timeline.pixelsPerUnit, timelineWidth, viewport],
  );
  const interactionViewport = React.useMemo(
    () => ({
      ...timelineViewport,
      height: height + TIME_AXIS_HEIGHT,
      offsetX: timelineViewport.offsetX - TASK_LIST_WIDTH / timelineViewport.pixelsPerUnitX,
      offsetY: timelineViewport.offsetY - TIME_AXIS_HEIGHT / timelineViewport.pixelsPerUnitY,
      width,
    }),
    [height, timelineViewport, width],
  );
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
      if (intent.type === 'marquee') {
        onSelectedTaskIdsChange?.({ selectedTaskIds: intent.itemIds });
        return;
      }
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
    [onSelectedTaskIdsChange, onTaskMove, onTaskResize, taskById, timeline],
  );
  const renderWorldLayer = React.useCallback(
    (layer: GridWorldLayerContext) => (
      <GanttWorldLayer
        currentDateOffset={timeline.currentDateOffset}
        interactionItems={interactionItems}
        intervals={timeline.intervals}
        layer={layer}
        nonWorkingOffsets={timeline.nonWorkingOffsets}
        taskById={taskById}
      />
    ),
    [interactionItems, taskById, timeline],
  );

  return (
    <GridInteractions
      interactionPolicy={editable ? interactionPolicy : 'passive'}
      items={interactionItems}
      resizeHandle={resizeHandle}
      selectedIds={selectedTaskIds}
      testID={testID === undefined ? undefined : `${testID}-interactions`}
      viewport={interactionViewport}
      onIntent={handleIntent}
    >
      <View style={{ width }}>
        <View direction="row" style={{ height: TIME_AXIS_HEIGHT, width }}>
          <View align="center" style={{ height: TIME_AXIS_HEIGHT, width: TASK_LIST_WIDTH }}>
            <Text variant="caption" weight="semiBold">
              Tasks
            </Text>
          </View>
          <NativeView
            style={{ height: TIME_AXIS_HEIGHT, position: 'relative', width: timelineWidth }}
          >
            <GridRuler
              accessibilityLabel="Gantt time axis"
              axis="x"
              formatLabel={(tick) =>
                formatGanttTimelineLabel(
                  timeline.originMilliseconds,
                  timeline.unitMilliseconds,
                  scale,
                  tick.position,
                )
              }
              testID={testID === undefined ? undefined : `${testID}-time-axis`}
              thickness={TIME_AXIS_HEIGHT}
              tickSource={{ kind: 'ticks', specification: { mode: 'fixed', step: 1 } }}
              viewport={timelineViewport}
            />
          </NativeView>
        </View>
        <TimeGrid
          interactiveLaneLabels
          contentWidth={timeline.contentWidth}
          height={height}
          intervals={timeline.intervals}
          laneLabelWidth={TASK_LIST_WIDTH}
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
                style={{ height: ROW_HEIGHT, paddingLeft: row.depth * 16, width: TASK_LIST_WIDTH }}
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
          selectedIntervalIds={selectedTaskIds}
          testID={testID}
          viewportControls="hidden"
          width={width}
          zoom={timeline.pixelsPerUnit}
          onIntervalPress={(interval) =>
            onSelectedTaskIdsChange?.({ selectedTaskIds: [interval.id] })
          }
          onViewportChange={handleViewportChange}
        />
      </View>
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
      style={{ flex: 1, minWidth: 8, overflow: 'hidden' }}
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
  interactionItems,
  taskById,
}: {
  readonly currentDateOffset: number | undefined;
  readonly interactionItems: readonly {
    readonly height: number;
    readonly id: string;
    readonly y: number;
  }[];
  readonly intervals: readonly {
    readonly extent: number;
    readonly id: string;
    readonly start: number;
  }[];
  readonly layer: GridWorldLayerContext;
  readonly nonWorkingOffsets: readonly number[];
  readonly taskById: ReadonlyMap<string, GanttTask>;
}) {
  const { theme } = useZoraTheme();
  const connectors = createGanttDependencyConnectors({
    intervals,
    layer,
    placements: interactionItems,
    taskById,
  });
  return (
    <>
      {nonWorkingOffsets.map((offset) => (
        <NativeView
          key={`non-working-${offset}`}
          pointerEvents="none"
          style={{
            backgroundColor: theme.semantics.neutral.surface,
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
            backgroundColor: theme.semantics.action.danger.base,
            height: layer.height,
            left: layer.origin.x + currentDateOffset * layer.pixelsPerUnitX,
            position: 'absolute',
            top: layer.origin.y,
            width: 2,
          }}
        />
      )}
      {connectors.map((connector) => (
        <React.Fragment key={connector.id}>
          {connector.segments.map((segment, index) => (
            <NativeView
              key={`${connector.id}-${index}`}
              pointerEvents="none"
              style={createConnectorSegmentStyle(segment, theme.semantics.neutral.divider)}
            />
          ))}
          <NativeView
            pointerEvents="none"
            style={createConnectorArrowStyle(connector, theme.semantics.neutral.divider)}
          />
        </React.Fragment>
      ))}
    </>
  );
}

/*** Positions one axis-aligned connector segment without turning endpoint coordinates into a box. */
function createConnectorSegmentStyle(
  segment: {
    readonly fromX: number;
    readonly fromY: number;
    readonly toX: number;
    readonly toY: number;
  },
  color: string,
) {
  const horizontal = segment.fromY === segment.toY;
  return {
    backgroundColor: color,
    height: horizontal ? 2 : Math.max(2, Math.abs(segment.toY - segment.fromY)),
    left: Math.min(segment.fromX, segment.toX),
    position: 'absolute' as const,
    top: Math.min(segment.fromY, segment.toY),
    width: horizontal ? Math.max(2, Math.abs(segment.toX - segment.fromX)) : 2,
  };
}

/*** Marks the target endpoint so forward and backward dependencies retain their direction. */
function createConnectorArrowStyle(
  connector: ReturnType<typeof createGanttDependencyConnectors>[number],
  color: string,
) {
  const targetSegment = connector.segments.at(-1);
  if (targetSegment === undefined) return {};
  const targetX = targetSegment.toX;
  const targetY = targetSegment.toY;
  return {
    backgroundColor: color,
    height: 8,
    left: connector.arrowDirection === 'left' ? targetX : targetX - 6,
    position: 'absolute' as const,
    top: targetY - 3,
    transform: [{ rotate: '45deg' }],
    width: 8,
  };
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
