import React from 'react';
import { View as NativeView, useWindowDimensions } from 'react-native';

import type {
  GridInteractionIntent,
  GridInteractionItem,
} from '../../../../types/grid-interactions';
import type { SchedulerEventChangeEvent, SchedulerProps } from '../../../../types/scheduler';
import type { TemporalDate } from '../../../../types/temporal';
import { Button } from '../../../button/public';
import { GridInteractions } from '../../../grid-interactions/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { TimeGrid } from '../../../time-grid/public';
import { Text } from '../../../typography/public';
import { createSchedulerBacklogDrop } from '../../application/createSchedulerBacklogDrop';
import { createSchedulerPresentation } from '../../application/createSchedulerPresentation';
import { createTimedRange } from '../../application/createTimedRange';
import { snapSchedulerMinute } from '../../application/snapSchedulerMinute';

const MINUTES_PER_DAY = 24 * 60;
const TIME_AXIS_WIDTH = 56;
const TIME_GRID_HEADER_HEIGHT = 36;
const MINIMUM_HEIGHT = 360;
const MINIMUM_LANE_WIDTH = 96;
const TIME_AXIS_LANE_ID = 'scheduler-time-axis';

/*** Renders a controlled time and resource Scheduler through the existing TimeGrid and GridInteractions owners. */
export const Scheduler = withZoraThemeScope(SchedulerInner);

/*** Maps serializable scheduler props to published grid presentation and proposal callbacks. */
function SchedulerInner({
  allDayEvents,
  backlogDrag,
  days = 3,
  defaultDisplayedDate,
  displayedDate = defaultDisplayedDate ?? today(),
  events = [],
  interactionPolicy,
  onBacklogDrop,
  onConflict,
  onCreate,
  onEventMove,
  onEventResize,
  onSelectedEventIdChange,
  readOnly = false,
  resources,
  selectedEventId,
  slotMinutes = 30,
  testID,
  timeZone = 'UTC',
  view = 'day',
  visibleEndMinute = MINUTES_PER_DAY,
  visibleStartMinute = 0,
  workingEndMinute = 17 * 60,
  workingStartMinute = 9 * 60,
}: SchedulerProps) {
  const { height: windowHeight, width: windowWidth } = useWindowDimensions();
  const [measuredWidth, setMeasuredWidth] = React.useState(0);
  const [viewport, setViewport] = React.useState({
    height: Math.max(MINIMUM_HEIGHT, windowHeight - 160),
    offsetX: 0,
    offsetY: 0,
    pixelsPerUnitX: 1,
    pixelsPerUnitY: 1,
    width: Math.max(1, windowWidth),
  });
  const presentation = React.useMemo(
    () =>
      createSchedulerPresentation({
        allDayEvents,
        days,
        displayedDate,
        events,
        resources,
        timeZone,
        view,
        visibleEndMinute,
        visibleStartMinute,
      }),
    [
      allDayEvents,
      days,
      displayedDate,
      events,
      resources,
      timeZone,
      view,
      visibleEndMinute,
      visibleStartMinute,
    ],
  );
  const width = measuredWidth || windowWidth || 320;
  const height = Math.max(MINIMUM_HEIGHT, windowHeight - 160);
  const laneWidth = Math.max(
    MINIMUM_LANE_WIDTH,
    (Math.max(width, TIME_AXIS_WIDTH + MINIMUM_LANE_WIDTH) - TIME_AXIS_WIDTH) /
      Math.max(1, presentation.dates.length),
  );
  const lanes = React.useMemo(
    () => presentation.lanes.map((lane) => ({ height: lane.width * laneWidth, id: lane.id })),
    [laneWidth, presentation.lanes],
  );
  const timeGridLanes = React.useMemo(
    () => [{ height: TIME_AXIS_WIDTH, id: TIME_AXIS_LANE_ID }, ...lanes],
    [lanes],
  );
  const laneOffsets = React.useMemo(
    () =>
      new Map(
        lanes.map((lane, index) => [
          lane.id,
          lanes.slice(0, index).reduce((sum, candidate) => sum + candidate.height, TIME_AXIS_WIDTH),
        ]),
      ),
    [lanes],
  );
  const interactionItems = React.useMemo<readonly GridInteractionItem[]>(
    () =>
      presentation.intervals.flatMap((interval) => {
        const lane = lanes.find((candidate) => candidate.id === interval.laneId);
        const x = laneOffsets.get(interval.laneId);
        return lane === undefined || x === undefined
          ? []
          : [
              {
                height: interval.extent,
                id: interval.id,
                readOnly: readOnly || interval.event.editable === false,
                width: lane.height,
                x,
                y: TIME_GRID_HEADER_HEIGHT + interval.start - visibleStartMinute,
              },
            ];
      }),
    [laneOffsets, lanes, presentation.intervals, readOnly, visibleStartMinute],
  );
  const contentWidth = TIME_AXIS_WIDTH + lanes.reduce((sum, lane) => sum + lane.height, 0);
  const contentHeight = TIME_GRID_HEADER_HEIGHT + visibleEndMinute - visibleStartMinute;
  const effectivePolicy = readOnly ? 'passive' : interactionPolicy;
  const emitChange = React.useCallback(
    (intent: GridInteractionIntent) => {
      if (intent.rects === undefined || (intent.type !== 'move' && intent.type !== 'resize'))
        return;
      const changes = intent.rects.flatMap((rect) => {
        const interval = presentation.intervals.find((candidate) => candidate.id === rect.id);
        if (!interval || interval.event.editable === false) return [];
        const { event } = interval;
        const destination = destinationAt(
          rect.x + rect.width / 2,
          presentation.lanes,
          laneOffsets,
          lanes,
        );
        if (!destination) return [];
        const startMinute = Math.max(
          visibleStartMinute,
          Math.round(rect.y - TIME_GRID_HEADER_HEIGHT + visibleStartMinute),
        );
        const endMinute = Math.max(
          startMinute + slotMinutes,
          Math.round(startMinute + rect.height),
        );
        const range = createTimedRange(destination.date, startMinute, endMinute, timeZone);
        if (!range) return [];
        const change: SchedulerEventChangeEvent = {
          eventId: event.id,
          range,
          resourceId: destination.resourceId,
        };
        const conflictEventIds = findDestinationConflictIds(
          presentation,
          event.id,
          destination,
          startMinute,
          endMinute,
        );
        if (conflictEventIds.length > 0)
          onConflict?.({
            conflictEventIds,
            eventId: event.id,
            resourceIds: destination.resourceId ? [destination.resourceId] : [],
          });
        return [change];
      });
      for (const change of changes) {
        if (intent.type === 'move') onEventMove?.(change);
        else onEventResize?.(change);
      }
    },
    [
      laneOffsets,
      lanes,
      onConflict,
      onEventMove,
      onEventResize,
      presentation,
      slotMinutes,
      timeZone,
      visibleStartMinute,
    ],
  );
  const selected = presentation.intervals.find((interval) => interval.event.id === selectedEventId);
  const accessibleChange = React.useCallback(
    (kind: 'move' | 'resize', direction: -1 | 1) => {
      if (
        !selected ||
        selected.event.editable === false ||
        readOnly ||
        effectivePolicy === 'passive'
      )
        return;
      const destination = presentation.lanes.find((lane) => lane.id === selected.laneId);
      if (!destination) return;
      const start = selected.start + (kind === 'move' ? direction * slotMinutes : 0);
      const extent = Math.max(
        slotMinutes,
        selected.extent + (kind === 'resize' ? direction * slotMinutes : 0),
      );
      const range = createTimedRange(destination.date, start, start + extent, timeZone);
      if (!range) return;
      const change: SchedulerEventChangeEvent = {
        eventId: selected.event.id,
        range,
        resourceId: destination.resourceId,
      };
      const conflictEventIds = findDestinationConflictIds(
        presentation,
        selected.event.id,
        destination,
        start,
        start + extent,
      );
      if (conflictEventIds.length > 0)
        onConflict?.({
          conflictEventIds,
          eventId: selected.event.id,
          resourceIds: destination.resourceId ? [destination.resourceId] : [],
        });
      if (kind === 'move') onEventMove?.(change);
      else onEventResize?.(change);
    },
    [
      effectivePolicy,
      onConflict,
      onEventMove,
      onEventResize,
      presentation,
      readOnly,
      selected,
      slotMinutes,
      timeZone,
    ],
  );
  const create = React.useCallback(() => {
    if (readOnly || effectivePolicy === 'passive') return;
    const range = createTimedRange(
      displayedDate,
      visibleStartMinute,
      visibleStartMinute + slotMinutes,
      timeZone,
    );
    if (!range) return;
    onCreate?.({
      range,
      resourceId: presentation.lanes[0]?.resourceId,
    });
  }, [
    displayedDate,
    effectivePolicy,
    onCreate,
    presentation.lanes,
    readOnly,
    slotMinutes,
    timeZone,
    visibleStartMinute,
  ]);
  const createAtMarquee = React.useCallback(
    (intent: GridInteractionIntent) => {
      if (
        intent.type !== 'marquee' ||
        intent.marquee === undefined ||
        readOnly ||
        effectivePolicy === 'passive'
      )
        return;
      const destination = destinationAt(
        intent.marquee.x + intent.marquee.width / 2,
        presentation.lanes,
        laneOffsets,
        lanes,
      );
      if (!destination) return;
      const startMinute = snapSchedulerMinute(
        Math.max(
          visibleStartMinute,
          intent.marquee.y - TIME_GRID_HEADER_HEIGHT + visibleStartMinute,
        ),
        visibleStartMinute,
        slotMinutes,
      );
      const endMinute = Math.min(
        visibleEndMinute,
        Math.max(
          startMinute + slotMinutes,
          snapSchedulerMinute(
            intent.marquee.y + intent.marquee.height - TIME_GRID_HEADER_HEIGHT + visibleStartMinute,
            visibleStartMinute,
            slotMinutes,
          ),
        ),
      );
      const range = createTimedRange(destination.date, startMinute, endMinute, timeZone);
      if (!range) return;
      onCreate?.({ range, resourceId: destination.resourceId });
    },
    [
      effectivePolicy,
      laneOffsets,
      lanes,
      onCreate,
      presentation.lanes,
      readOnly,
      slotMinutes,
      timeZone,
      visibleEndMinute,
      visibleStartMinute,
    ],
  );
  const createAtBacklogDrop = React.useCallback(
    (intent: GridInteractionIntent) => {
      if (
        intent.type !== 'drop' ||
        intent.drop === undefined ||
        readOnly ||
        effectivePolicy === 'passive'
      )
        return;
      const destination = destinationAt(
        intent.drop.point.x,
        presentation.lanes,
        laneOffsets,
        lanes,
      );
      if (!destination) return;
      const event = createSchedulerBacklogDrop({
        date: destination.date,
        dropPointY: intent.drop.point.y - TIME_GRID_HEADER_HEIGHT + visibleStartMinute,
        resourceId: destination.resourceId,
        slotMinutes,
        timeZone,
        visibleEndMinute,
        visibleStartMinute,
        workItemId: intent.drop.sourceId,
      });
      if (event !== undefined) onBacklogDrop?.(event);
    },
    [
      effectivePolicy,
      laneOffsets,
      lanes,
      onBacklogDrop,
      presentation.lanes,
      readOnly,
      slotMinutes,
      timeZone,
      visibleEndMinute,
      visibleStartMinute,
    ],
  );
  return (
    <View accessibilityLabel="Scheduler" gap="s" testID={testID}>
      <View direction="row" justify="space-between">
        <Text accessibilityRole="header" variant="label" weight="semiBold">
          {schedulerLabel(view, presentation.dates, resources)}
        </Text>
        <Button
          interactionPolicy={effectivePolicy}
          size="s"
          testID={testID === undefined ? undefined : `${testID}-create`}
          variant="outline"
          onPress={create}
        >
          Create at {formatMinute(visibleStartMinute)}
        </Button>
      </View>
      {presentation.allDayEvents.length > 0 ? (
        <View accessibilityLabel="All-day events" direction="row" gap="xs">
          {presentation.allDayEvents.map((event) => (
            <Button
              interactionPolicy={effectivePolicy}
              key={event.id}
              size="s"
              variant="outline"
              onPress={() => onSelectedEventIdChange?.(event.id)}
            >
              {event.title}
            </Button>
          ))}
        </View>
      ) : null}
      {selected && selected.event.editable !== false ? (
        <View accessibilityLabel={`Edit ${selected.event.title}`} direction="row" gap="xs">
          <Button
            interactionPolicy={effectivePolicy}
            size="s"
            variant="ghost"
            onPress={() => accessibleChange('move', -1)}
          >
            Earlier
          </Button>
          <Button
            interactionPolicy={effectivePolicy}
            size="s"
            variant="ghost"
            onPress={() => accessibleChange('move', 1)}
          >
            Later
          </Button>
          <Button
            interactionPolicy={effectivePolicy}
            size="s"
            variant="ghost"
            onPress={() => accessibleChange('resize', -1)}
          >
            Shorter
          </Button>
          <Button
            interactionPolicy={effectivePolicy}
            size="s"
            variant="ghost"
            onPress={() => accessibleChange('resize', 1)}
          >
            Longer
          </Button>
        </View>
      ) : null}
      <NativeView
        style={{ height, width: '100%' }}
        onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
      >
        <GridInteractions
          externalDrag={backlogDrag}
          interactionPolicy={effectivePolicy}
          items={interactionItems}
          selectedIds={selected ? [selected.id] : []}
          snap={{
            enabled: true,
            priorities: ['grid'],
            tolerancePixels: 12,
            y: createSlotSnaps(visibleStartMinute, visibleEndMinute, slotMinutes),
          }}
          testID={testID === undefined ? undefined : `${testID}-interactions`}
          viewport={{ ...viewport, height, width }}
          onIntent={(intent) => {
            createAtBacklogDrop(intent);
            createAtMarquee(intent);
            emitChange(intent);
          }}
        >
          <TimeGrid
            contentHeight={contentHeight}
            contentWidth={contentWidth}
            height={height}
            interactionPolicy={effectivePolicy}
            intervals={presentation.intervals.map((interval) => ({
              extent: interval.extent,
              id: interval.id,
              laneId: interval.laneId,
              start: TIME_GRID_HEADER_HEIGHT + interval.start - visibleStartMinute,
            }))}
            lanes={timeGridLanes}
            orientation="vertical"
            overscanPixels={0}
            renderInterval={(interval) => {
              const event = presentation.intervals.find(
                (candidate) => candidate.id === interval.id,
              )?.event;
              const conflict = event ? presentation.conflicts.get(event.id)?.length : 0;
              return (
                <View
                  bg={conflict ? 'critical' : 'subtle'}
                  borderColor={conflict ? 'critical' : 'primary'}
                  borderWidth={1}
                  gap="xxs"
                  p="xs"
                  radius="s"
                >
                  <Text numberOfLines={1} variant="caption" weight="semiBold">
                    {event?.title}
                  </Text>
                  {conflict ? <Text variant="caption">Conflict</Text> : null}
                </View>
              );
            }}
            renderWorldLayer={(layer) => (
              <SchedulerGeometry
                availability={presentation.availability}
                laneOffsets={laneOffsets}
                lanes={presentation.lanes}
                layer={layer}
                slotMinutes={slotMinutes}
                visibleEndMinute={visibleEndMinute}
                visibleStartMinute={visibleStartMinute}
                workingEndMinute={workingEndMinute}
                workingStartMinute={workingStartMinute}
              />
            )}
            selectedIntervalIds={selected ? [selected.id] : []}
            testID={testID === undefined ? undefined : `${testID}-grid`}
            viewport={{ ...viewport, height, width }}
            viewportControls="hidden"
            viewportInteraction="locked"
            width={width}
            onFocusedIntervalIdChange={(id) =>
              onSelectedEventIdChange?.(
                presentation.intervals.find((interval) => interval.id === id)?.event.id ?? id,
              )
            }
            onIntervalPress={(interval) =>
              onSelectedEventIdChange?.(
                presentation.intervals.find((candidate) => candidate.id === interval.id)?.event
                  .id ?? interval.id,
              )
            }
            onViewportChange={setViewport}
          />
        </GridInteractions>
      </NativeView>
    </View>
  );
}

/*** Draws Scheduler slot, work-hour, resource, and free/busy overlays in TimeGrid world coordinates. */
function SchedulerGeometry({
  availability,
  laneOffsets,
  lanes,
  layer,
  slotMinutes,
  visibleEndMinute,
  visibleStartMinute,
  workingEndMinute,
  workingStartMinute,
}: {
  readonly availability: ReturnType<typeof createSchedulerPresentation>['availability'];
  readonly laneOffsets: ReadonlyMap<string, number>;
  readonly lanes: ReturnType<typeof createSchedulerPresentation>['lanes'];
  readonly layer: {
    readonly height: number;
    readonly origin: { readonly x: number; readonly y: number };
    readonly pixelsPerUnitX: number;
    readonly pixelsPerUnitY: number;
    readonly width: number;
  };
  readonly slotMinutes: number;
  readonly visibleEndMinute: number;
  readonly visibleStartMinute: number;
  readonly workingEndMinute: number;
  readonly workingStartMinute: number;
}) {
  const { theme } = useZoraTheme();
  return (
    <NativeView pointerEvents="none" style={{ height: layer.height, width: layer.width }}>
      {lanes.map((lane) => {
        const x = laneOffsets.get(lane.id) ?? TIME_AXIS_WIDTH;
        return (
          <NativeView
            key={lane.id}
            style={{
              borderLeftWidth: 1,
              height: layer.height - layer.origin.y,
              left: layer.origin.x + x * layer.pixelsPerUnitX,
              position: 'absolute',
              top: layer.origin.y,
              width: lane.width * layer.pixelsPerUnitX,
            }}
          >
            <Text align="center" variant="caption" weight="semiBold">
              {lane.resourceId ?? lane.date}
            </Text>
          </NativeView>
        );
      })}
      {Array.from(
        { length: Math.floor((visibleEndMinute - visibleStartMinute) / slotMinutes) + 1 },
        (_, index) => {
          const minute = visibleStartMinute + index * slotMinutes;
          const top =
            layer.origin.y +
            (TIME_GRID_HEADER_HEIGHT + minute - visibleStartMinute) * layer.pixelsPerUnitY;
          return (
            <React.Fragment key={minute}>
              <NativeView
                style={{
                  borderTopWidth: 1,
                  left: layer.origin.x + TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
                  position: 'absolute',
                  top,
                  width: layer.width - TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
                }}
              />
              {minute % 60 === 0 ? (
                <Text
                  align="right"
                  style={{
                    left: layer.origin.x,
                    position: 'absolute',
                    top,
                    width: TIME_AXIS_WIDTH * layer.pixelsPerUnitX - 6,
                  }}
                  variant="caption"
                >
                  {formatMinute(minute)}
                </Text>
              ) : null}
            </React.Fragment>
          );
        },
      )}
      {availability.map((overlay, index) =>
        overlay.laneIds.map((laneId) => {
          const lane = lanes.find((candidate) => candidate.id === laneId);
          const x = laneOffsets.get(laneId);
          return lane === undefined || x === undefined ? null : (
            <NativeView
              key={`${overlay.date}:${laneId}:${index}`}
              style={{
                backgroundColor:
                  overlay.availability === 'free'
                    ? 'transparent'
                    : theme.semantics.neutral.surfaceHover,
                height: (overlay.end - overlay.start) * layer.pixelsPerUnitY,
                left: layer.origin.x + x * layer.pixelsPerUnitX,
                position: 'absolute',
                top:
                  layer.origin.y +
                  (TIME_GRID_HEADER_HEIGHT + overlay.start - visibleStartMinute) *
                    layer.pixelsPerUnitY,
                width: lane.width * layer.pixelsPerUnitX,
              }}
            />
          );
        }),
      )}
      <NativeView
        style={{
          backgroundColor: theme.semantics.neutral.surface,
          height: Math.max(0, workingStartMinute - visibleStartMinute) * layer.pixelsPerUnitY,
          left: layer.origin.x + TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
          position: 'absolute',
          top: layer.origin.y + TIME_GRID_HEADER_HEIGHT * layer.pixelsPerUnitY,
          width: layer.width - TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
        }}
      />
      <NativeView
        style={{
          backgroundColor: theme.semantics.neutral.surface,
          height: Math.max(0, visibleEndMinute - workingEndMinute) * layer.pixelsPerUnitY,
          left: layer.origin.x + TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
          position: 'absolute',
          top:
            layer.origin.y +
            (TIME_GRID_HEADER_HEIGHT + workingEndMinute - visibleStartMinute) *
              layer.pixelsPerUnitY,
          width: layer.width - TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
        }}
      />
    </NativeView>
  );
}

/*** Locates the date and resource lane selected by GridInteractions' world-space proposal. */
function destinationAt(
  x: number,
  presentationLanes: ReturnType<typeof createSchedulerPresentation>['lanes'],
  offsets: ReadonlyMap<string, number>,
  lanes: readonly { readonly height: number; readonly id: string }[],
): undefined | { readonly date: TemporalDate; readonly resourceId?: string } {
  const lane = presentationLanes.find((candidate) => {
    const offset = offsets.get(candidate.id);
    const width = lanes.find((item) => item.id === candidate.id)?.height;
    return offset !== undefined && width !== undefined && offset <= x && x < offset + width;
  });
  return lane === undefined ? undefined : { date: lane.date, resourceId: lane.resourceId };
}

/*** Finds intervals that overlap a proposed timed range in its destination date and resource lane. */
function findDestinationConflictIds(
  presentation: ReturnType<typeof createSchedulerPresentation>,
  eventId: string,
  destination: { readonly date: TemporalDate; readonly resourceId?: string },
  startMinute: number,
  endMinute: number,
): readonly string[] {
  return presentation.intervals
    .filter((candidate) => {
      const candidateLane = presentation.lanes.find((lane) => lane.id === candidate.laneId);
      return (
        candidate.event.id !== eventId &&
        candidateLane?.date === destination.date &&
        candidate.resourceId === destination.resourceId &&
        candidate.start < endMinute &&
        startMinute < candidate.start + candidate.extent
      );
    })
    .map((candidate) => candidate.event.id);
}

/*** Creates grid-view snap candidates at the configured Scheduler slot granularity. */
function createSlotSnaps(start: number, end: number, slotMinutes: number) {
  return Array.from({ length: Math.floor((end - start) / slotMinutes) + 1 }, (_, index) => ({
    coordinate: TIME_GRID_HEADER_HEIGHT + index * slotMinutes,
    kind: 'grid' as const,
  }));
}

/*** Produces a compact accessible time label without creating locale-specific scheduling state. */
function formatMinute(minute: number): string {
  return `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;
}

/*** Labels each supported Scheduler mode while preserving Calendar as the date-navigation owner. */
function schedulerLabel(
  view: SchedulerProps['view'],
  dates: readonly TemporalDate[],
  resources: SchedulerProps['resources'],
): string {
  return `${view === 'resourceDay' || view === 'resourceWeek' ? `${resources?.length ?? 0} resources · ` : ''}${dates.length} day${dates.length === 1 ? '' : 's'} scheduler`;
}

/*** Reads the current local date as a serializable TemporalDate default. */
function today(): TemporalDate {
  return new Date().toISOString().slice(0, 10) as TemporalDate;
}
