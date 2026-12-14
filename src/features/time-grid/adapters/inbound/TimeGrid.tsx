import React from 'react';
import { Pressable, View } from 'react-native';

import {
  getLaneIntervalPlacement,
  getVisibleGridItems,
  type GridLaneIntervalPlacement,
  type GridViewport,
} from '@ankhorage/grid-view';

import type { TimeGridProps } from '../../../../types/time-grid';
import { GridView } from '../../../grid-view/public';
import { resolveTimeGridNextFocusId } from '../../application/resolveTimeGridNextFocusId';
import { resolveTimeGridVisibleIntervals } from '../../application/resolveTimeGridVisibleIntervals';

import { TimeGridKeyboardProxy } from './TimeGridKeyboardProxy';

/*** Presents virtualized variable-height interval lanes through ZORA's shared GridView renderer. */
export function TimeGrid({
  contentHeight: requestedContentHeight,
  contentWidth,
  focusedIntervalId,
  height,
  interactiveLaneLabels = false,
  interactionPolicy,
  intervals,
  laneLabelWidth = 0,
  lanes,
  onFocusedIntervalIdChange,
  onIntervalPress,
  onViewportChange,
  onVisibleIntervalIdsChange,
  orientation = 'horizontal',
  overscanPixels,
  renderInterval,
  renderLaneLabel,
  renderWorldLayer,
  revealPaddingPixels,
  selectedIntervalIds = [],
  testID,
  viewportControls,
  viewport: controlledViewport,
  viewportInteraction,
  width,
  zoom,
}: TimeGridProps) {
  const scale = Math.max(0.01, zoom ?? 1);
  const resolvedLaneLabelWidth =
    orientation === 'horizontal' && renderLaneLabel ? Math.max(0, laneLabelWidth) : 0;
  const gridWidth = Math.max(1, width - resolvedLaneLabelWidth);
  const [scrollOffsets, setScrollOffsets] = React.useState(() => ({
    offsetX: 0,
    offsetY: 0,
  }));
  const uncontrolledViewport = React.useMemo<GridViewport>(
    () => ({
      ...scrollOffsets,
      height,
      pixelsPerUnitX: scale,
      pixelsPerUnitY: scale,
      width: gridWidth,
    }),
    [gridWidth, height, scale, scrollOffsets],
  );
  const viewport = controlledViewport ?? uncontrolledViewport;
  const intervalById = React.useMemo(
    () => new Map(intervals.map((interval) => [interval.id, interval])),
    [intervals],
  );
  const selectedIds = React.useMemo(() => new Set(selectedIntervalIds), [selectedIntervalIds]);
  const laneExtent = React.useMemo(
    () => lanes.reduce((total, lane) => total + lane.height, 0),
    [lanes],
  );
  const contentHeight = orientation === 'vertical' ? (requestedContentHeight ?? 0) : laneExtent;
  const resolvedContentWidth = orientation === 'vertical' ? laneExtent : contentWidth;
  const placements = React.useMemo(
    () =>
      orientation === 'vertical'
        ? createVerticalPlacements(lanes, intervals)
        : intervals.map((interval) => getLaneIntervalPlacement(lanes, interval)),
    [intervals, lanes, orientation],
  );
  const visibleIntervals = React.useMemo(
    () =>
      orientation === 'vertical'
        ? getVisibleGridItems(placements, viewport, overscanPixels)
        : resolveTimeGridVisibleIntervals(lanes, intervals, viewport, overscanPixels),
    [intervals, lanes, orientation, overscanPixels, placements, viewport],
  );
  const focusedPlacement = React.useMemo(() => {
    return placements.find((interval) => interval.id === focusedIntervalId);
  }, [focusedIntervalId, placements]);
  const gridItems = React.useMemo(
    () =>
      focusedPlacement && !visibleIntervals.some((interval) => interval.id === focusedPlacement.id)
        ? [...visibleIntervals, focusedPlacement]
        : visibleIntervals,
    [focusedPlacement, visibleIntervals],
  );
  const labelIntervals = React.useMemo(
    () =>
      lanes.map((lane) => ({
        extent: resolvedContentWidth,
        id: `lane-label-${lane.id}`,
        laneId: lane.id,
        start: 0,
      })),
    [lanes, resolvedContentWidth],
  );
  const visibleLabels = React.useMemo(
    () => resolveTimeGridVisibleIntervals(lanes, labelIntervals, viewport, overscanPixels),
    [labelIntervals, lanes, overscanPixels, viewport],
  );

  const handleViewportChange = React.useCallback(
    (nextViewport: GridViewport) => {
      if (controlledViewport === undefined)
        setScrollOffsets((current) =>
          current.offsetX === nextViewport.offsetX && current.offsetY === nextViewport.offsetY
            ? current
            : { offsetX: nextViewport.offsetX, offsetY: nextViewport.offsetY },
        );
      onViewportChange?.(nextViewport);
    },
    [controlledViewport, onViewportChange],
  );

  const resolveNextFocusId = React.useCallback(
    (intervalId: string, direction: 'down' | 'left' | 'right' | 'up') => {
      return resolveTimeGridNextFocusId(placements, intervalId, direction);
    },
    [placements],
  );

  return (
    <View style={{ flexDirection: 'row', height, width }} testID={testID}>
      {orientation === 'horizontal' && renderLaneLabel ? (
        <View
          accessibilityElementsHidden={!interactiveLaneLabels}
          pointerEvents={interactiveLaneLabels ? 'auto' : 'none'}
          style={{ height, overflow: 'hidden', width: resolvedLaneLabelWidth }}
        >
          {visibleLabels.map((placement) => {
            const lane = lanes[placement.laneIndex];
            if (!lane) return null;
            return (
              <View
                key={lane.id}
                style={{
                  height: placement.height * scale,
                  position: 'absolute',
                  top: (placement.y - viewport.offsetY) * scale,
                }}
                testID={testID === undefined ? undefined : `${testID}-lane-label-${lane.id}`}
              >
                {renderLaneLabel(lane)}
              </View>
            );
          })}
        </View>
      ) : null}
      <GridView
        contentHeight={contentHeight}
        contentWidth={resolvedContentWidth}
        focusedItemId={focusedIntervalId}
        height={height}
        interactionPolicy={interactionPolicy}
        items={gridItems}
        overscanPixels={overscanPixels}
        renderItem={(placement) => {
          const interval = intervalById.get(placement.id);
          if (!interval) return null;
          const selected = selectedIds.has(interval.id);
          return (
            <TimeGridKeyboardProxy
              onKeyDown={(key) => {
                const direction = resolveKeyboardDirection(key);
                const nextId =
                  direction === undefined ? undefined : resolveNextFocusId(interval.id, direction);
                if (!nextId) return false;
                onFocusedIntervalIdChange?.(nextId);
                return true;
              }}
            >
              <Pressable
                accessibilityLabel={`Interval ${interval.id}`}
                accessibilityRole="button"
                disabled={interactionPolicy === 'passive'}
                style={{ flex: 1 }}
                testID={testID === undefined ? undefined : `${testID}-interval-${interval.id}`}
                onPress={() => {
                  onFocusedIntervalIdChange?.(interval.id);
                  onIntervalPress?.(interval);
                }}
              >
                {renderInterval(interval, selected)}
              </Pressable>
            </TimeGridKeyboardProxy>
          );
        }}
        renderWorldLayer={renderWorldLayer}
        revealPaddingPixels={revealPaddingPixels}
        testID={testID === undefined ? undefined : `${testID}-viewport`}
        viewport={controlledViewport}
        viewportControls={viewportControls}
        viewportInteraction={viewportInteraction}
        width={gridWidth}
        zoom={zoom}
        onViewportChange={handleViewportChange}
        onVisibleItemIdsChange={onVisibleIntervalIdsChange}
      />
    </View>
  );
}

/*** Maps date lanes and time intervals into a conventional vertical-time world. */
function createVerticalPlacements(
  lanes: TimeGridProps['lanes'],
  intervals: TimeGridProps['intervals'],
): readonly GridLaneIntervalPlacement[] {
  const offsets = new Map<string, number>();
  lanes.reduce((offset, lane) => {
    offsets.set(lane.id, offset);
    return offset + lane.height;
  }, 0);
  return intervals.flatMap((interval) => {
    const x = offsets.get(interval.laneId);
    const laneIndex = lanes.findIndex((candidate) => candidate.id === interval.laneId);
    const lane = lanes.find((candidate) => candidate.id === interval.laneId);
    return x === undefined || lane === undefined || laneIndex < 0
      ? []
      : [
          {
            ...interval,
            height: interval.extent,
            laneIndex,
            width: lane.height,
            x,
            y: interval.start,
          },
        ];
  });
}

/*** Maps desktop arrow keys to the platform-neutral interval navigation directions. */
function resolveKeyboardDirection(key: string): 'down' | 'left' | 'right' | 'up' | undefined {
  if (key === 'ArrowDown') return 'down';
  if (key === 'ArrowLeft') return 'left';
  if (key === 'ArrowRight') return 'right';
  if (key === 'ArrowUp') return 'up';
  return undefined;
}
