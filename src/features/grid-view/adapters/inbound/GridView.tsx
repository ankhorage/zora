import {
  constrainViewport,
  getVisibleGridItems,
  type GridPoint,
  type GridViewport,
  type GridViewportConstraints,
  panViewport,
  revealWorldRect,
  worldToViewport,
  zoomViewportAt,
} from '@ankhorage/grid-view';
import React from 'react';
import {
  Platform,
  Pressable as NativePressable,
  ScrollView as NativeScrollView,
  Text as NativeText,
  View as NativeView,
} from 'react-native';

import type { GridScrollAxis, GridScrollSync, GridViewProps } from '../../../../types/grid-view';
import type { ReactNativeComponentInstance } from '../../../../types/react-native';
import { ScrollGestureLockContext } from '../../../layout/adapters/inbound/ScrollGestureLockContext';
import { useScrollGestureLock } from '../../../layout/adapters/inbound/useScrollGestureLock';
import { createScrollGestureLock } from '../../../layout/utils/createScrollGestureLock';
import { createGridScrollSync } from '../../application/createGridScrollSync';

type PinchGesture = Readonly<{ distance: number; focalPoint: GridPoint }>;
type ScrollAxisMapping = Readonly<{ contentSize: number; origin: number; position: number }>;
type ScrollMapping = Readonly<{
  horizontal: ScrollAxisMapping;
  vertical: ScrollAxisMapping;
}>;
type ViewportOrigin = Readonly<{ x: number; y: number }>;
type FocusRevealProposal = Readonly<{
  focusedItemId: string;
  sourceViewport: GridViewport;
  viewport: GridViewport;
}>;
type PinchTouch = Readonly<{ pageX: number; pageY: number }>;

/*** Renders a controlled or uncontrolled, virtualized 2D world through the canonical grid viewport engine. */
export function GridView({
  items,
  contentWidth,
  contentHeight,
  width,
  height,
  viewport: controlledViewport,
  defaultViewport,
  viewportConstraints,
  zoomLimits,
  zoom = 1,
  overscanPixels = 160,
  focusedItemId,
  revealPaddingPixels = 8,
  interactionPolicy,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  testID,
  viewportInteraction = 'enabled',
  viewportControls = 'visible',
  renderWorldLayer,
}: GridViewProps) {
  const parentScrollLock = useScrollGestureLock();
  const [uncontrolledViewport, setUncontrolledViewport] = React.useState(() =>
    createInitialViewport(width, height, zoom, defaultViewport),
  );
  const horizontalScrollRef =
    React.useRef<ReactNativeComponentInstance<typeof NativeScrollView>>(null);
  const verticalScrollRef =
    React.useRef<ReactNativeComponentInstance<typeof NativeScrollView>>(null);
  const gridRef = React.useRef<ReactNativeComponentInstance<typeof NativeView>>(null);
  const panRef = React.useRef<(displacement: GridPoint) => void>(() => undefined);
  const scrollSyncRef = React.useRef<GridScrollSync | undefined>(undefined);
  const dragPanRef = React.useRef<GridPoint | undefined>(undefined);
  const pinchGestureRef = React.useRef<PinchGesture | undefined>(undefined);
  const pinchMeasurementRef = React.useRef(0);
  const pinchSessionRef = React.useRef(0);
  const viewportOriginRef = React.useRef<ViewportOrigin>({ x: 0, y: 0 });
  const focusRevealProposalRef = React.useRef<FocusRevealProposal | undefined>(undefined);
  const focusRevealViewportRef = React.useRef<GridViewport | undefined>(undefined);
  const [activeItemGestures, setActiveItemGestures] = React.useState(0);
  const [isPinching, setIsPinching] = React.useState(false);
  const constraints = React.useMemo(
    () => viewportConstraints ?? createContentConstraints(contentWidth, contentHeight),
    [contentHeight, contentWidth, viewportConstraints],
  );
  const sourceViewport = controlledViewport ?? uncontrolledViewport;
  const viewport = React.useMemo(
    () => constrainViewport({ ...sourceViewport, height, width }, constraints),
    [constraints, height, sourceViewport, width],
  );
  const viewportRef = React.useRef(viewport);
  const visibleItems = React.useMemo(
    () => getVisibleGridItems(items, viewport, overscanPixels),
    [items, overscanPixels, viewport],
  );
  const viewportVisibleIds = React.useMemo(
    () => getVisibleGridItems(visibleItems, viewport).map((item) => item.id),
    [viewport, visibleItems],
  );
  const focusedItem = items.find((item) => item.id === focusedItemId);
  const focusedItemHeight = focusedItem?.height;
  const focusedItemIdForReveal = focusedItem?.id;
  const focusedItemWidth = focusedItem?.width;
  const focusedItemX = focusedItem?.x;
  const focusedItemY = focusedItem?.y;
  const previousVisibleIdsRef = React.useRef<readonly string[]>([]);
  const uncontrolled = controlledViewport === undefined;
  const interactive = interactionPolicy !== 'passive';
  const viewportInteractive = interactive && viewportInteraction === 'enabled';
  const scrollLock = React.useMemo(
    () =>
      createScrollGestureLock(parentScrollLock, (delta) =>
        setActiveItemGestures((count) => count + delta),
      ),
    [parentScrollLock],
  );

  const publish = React.useCallback(
    (nextViewport: GridViewport) => {
      if (areViewportsEqual(viewportRef.current, nextViewport)) return;
      viewportRef.current = nextViewport;
      if (uncontrolled) setUncontrolledViewport(nextViewport);
      onViewportChange?.(nextViewport);
    },
    [onViewportChange, uncontrolled],
  );
  const publishRef = React.useRef(publish);
  const pan = (displacement: GridPoint) =>
    publish(panViewport(viewportRef.current, displacement, constraints));
  const zoomAt = (focalPoint: GridPoint, factor: number) =>
    publish(
      zoomViewportAt(
        viewportRef.current,
        focalPoint,
        {
          pixelsPerUnitX: viewportRef.current.pixelsPerUnitX * factor,
          pixelsPerUnitY: viewportRef.current.pixelsPerUnitY * factor,
        },
        zoomLimits,
        constraints,
      ),
    );

  React.useLayoutEffect(() => {
    viewportRef.current = viewport;
  }, [viewport]);

  React.useEffect(() => {
    publishRef.current = publish;
  }, [publish]);

  React.useEffect(() => {
    panRef.current = pan;
  });

  // Declared before the viewport-sync effect so the arbiter exists when that effect runs.
  React.useEffect(() => {
    const scrollSync = createGridScrollSync({
      acceptUnownedScroll: Platform.OS === 'web',
      onUserScroll: (axis, displacement) =>
        panRef.current(axis === 'x' ? { x: -displacement, y: 0 } : { x: 0, y: -displacement }),
      scrollTo: (axis, offset, animated) => {
        if (axis === 'x') horizontalScrollRef.current?.scrollTo({ animated, x: offset });
        else verticalScrollRef.current?.scrollTo({ animated, y: offset });
      },
    });
    scrollSyncRef.current = scrollSync;
    return () => {
      scrollSync.dispose();
      scrollSyncRef.current = undefined;
    };
  }, []);

  /** Routes native scroll events to the arbiter unless a pinch or an item gesture owns the scroll. */
  const handleNativeScroll = (axis: GridScrollAxis, offset: number) => {
    console.log('[flow-diagnostic] native-scroll', {
      activeItemGesture: scrollLock.isActive?.() === true,
      axis,
      offset,
      pinching: pinchGestureRef.current !== undefined,
    });
    if (scrollLock.isActive?.()) {
      const mapping = createScrollMapping(viewportRef.current, constraints);
      scrollSyncRef.current?.restore(
        axis,
        offset,
        axis === 'x' ? mapping.horizontal.position : mapping.vertical.position,
      );
      return;
    }
    if (!pinchGestureRef.current) scrollSyncRef.current?.scrolled(axis, offset);
  };

  /*** Keeps locked native lifecycle signals under the same restore ownership as their scroll frames. */
  const handleNativeScrollBegan = (axis: GridScrollAxis, offset: number) => {
    console.log('[flow-diagnostic] native-scroll-began', {
      activeItemGesture: scrollLock.isActive?.() === true,
      axis,
      offset,
    });
    if (scrollLock.isActive?.()) {
      const mapping = createScrollMapping(viewportRef.current, constraints);
      scrollSyncRef.current?.restore(
        axis,
        offset,
        axis === 'x' ? mapping.horizontal.position : mapping.vertical.position,
      );
      return;
    }
    scrollSyncRef.current?.dragBegan(axis, offset);
  };

  /*** Keeps locked native completion signals from settling a descendant gesture as a viewport pan. */
  const handleNativeScrollEnded = (axis: GridScrollAxis, offset: number) => {
    console.log('[flow-diagnostic] native-scroll-ended', {
      activeItemGesture: scrollLock.isActive?.() === true,
      axis,
      offset,
    });
    if (scrollLock.isActive?.()) {
      const mapping = createScrollMapping(viewportRef.current, constraints);
      scrollSyncRef.current?.restore(
        axis,
        offset,
        axis === 'x' ? mapping.horizontal.position : mapping.vertical.position,
      );
      return;
    }
    scrollSyncRef.current?.scrollEnded(axis, offset);
  };

  const refreshViewportOrigin = React.useCallback(() => {
    gridRef.current?.measureInWindow((x, y) => {
      viewportOriginRef.current = { x, y };
    });
  }, []);

  const measurePinchGesture = React.useCallback(
    (
      touches: readonly PinchTouch[],
      session: number,
      onMeasured: (pinch: PinchGesture | undefined) => void,
    ) => {
      const measurement = pinchMeasurementRef.current + 1;
      pinchMeasurementRef.current = measurement;
      gridRef.current?.measureInWindow((x, y) => {
        if (measurement !== pinchMeasurementRef.current || session !== pinchSessionRef.current) {
          return;
        }
        viewportOriginRef.current = { x, y };
        onMeasured(getPinchGesture(touches, width, height, { x, y }));
      });
    },
    [height, width],
  );

  React.useLayoutEffect(() => {
    refreshViewportOrigin();
  }, [height, refreshViewportOrigin, width]);

  React.useEffect(
    () => () => {
      pinchMeasurementRef.current += 1;
      pinchSessionRef.current += 1;
    },
    [],
  );

  React.useEffect(() => {
    if (!onVisibleItemIdsChange) return;
    const previous = previousVisibleIdsRef.current;
    if (
      previous.length === viewportVisibleIds.length &&
      previous.every((id, index) => id === viewportVisibleIds.at(index))
    ) {
      return;
    }
    previousVisibleIdsRef.current = viewportVisibleIds;
    onVisibleItemIdsChange(viewportVisibleIds);
  }, [onVisibleItemIdsChange, viewportVisibleIds]);

  React.useEffect(() => {
    const position = createScrollMapping(viewport, constraints);
    const nextPosition = {
      x: position.horizontal.position,
      y: position.vertical.position,
    };
    if (scrollSyncRef.current?.isCurrent(nextPosition)) return;
    const animated =
      focusRevealViewportRef.current !== undefined &&
      areViewportsEqual(viewport, focusRevealViewportRef.current);
    scrollSyncRef.current?.request(nextPosition, animated);
    if (animated) focusRevealViewportRef.current = undefined;
  }, [constraints, viewport]);

  React.useEffect(() => {
    if (
      focusedItemHeight === undefined ||
      focusedItemIdForReveal === undefined ||
      focusedItemWidth === undefined ||
      focusedItemX === undefined ||
      focusedItemY === undefined
    ) {
      focusRevealProposalRef.current = undefined;
      return;
    }
    const sourceViewport = viewportRef.current;
    const revealed = revealWorldRect(
      sourceViewport,
      {
        height: focusedItemHeight,
        width: focusedItemWidth,
        x: focusedItemX,
        y: focusedItemY,
      },
      revealPaddingPixels,
      constraints,
    );
    if (
      isRepeatedControlledFocusRevealProposal({
        controlled: !uncontrolled,
        focusedItemId: focusedItemIdForReveal,
        previous: focusRevealProposalRef.current,
        sourceViewport,
        viewport: revealed,
      })
    ) {
      return;
    }
    focusRevealProposalRef.current = {
      focusedItemId: focusedItemIdForReveal,
      sourceViewport,
      viewport: revealed,
    };
    focusRevealViewportRef.current = areViewportsEqual(sourceViewport, revealed)
      ? undefined
      : revealed;
    publishRef.current(revealed);
  }, [
    constraints,
    focusedItemHeight,
    focusedItemIdForReveal,
    focusedItemWidth,
    focusedItemX,
    focusedItemY,
    revealPaddingPixels,
    uncontrolled,
  ]);

  const scrollMapping = createScrollMapping(viewport, constraints);

  const syncScrollPosition = () => {
    const nextMapping = createScrollMapping(viewportRef.current, constraints);
    const nextPosition = {
      x: nextMapping.horizontal.position,
      y: nextMapping.vertical.position,
    };
    scrollSyncRef.current?.request(nextPosition, false);
  };

  return (
    <ScrollGestureLockContext.Provider value={scrollLock}>
      <NativeView
        ref={gridRef}
        accessibilityLabel="Interactive grid viewport"
        onLayout={refreshViewportOrigin}
        onTouchEnd={() => {
          const wasPinching = pinchGestureRef.current !== undefined;
          pinchMeasurementRef.current += 1;
          pinchSessionRef.current += 1;
          pinchGestureRef.current = undefined;
          setIsPinching(false);
          if (wasPinching) syncScrollPosition();
        }}
        onTouchCancel={() => {
          const wasPinching = pinchGestureRef.current !== undefined;
          pinchMeasurementRef.current += 1;
          pinchSessionRef.current += 1;
          pinchGestureRef.current = undefined;
          setIsPinching(false);
          if (wasPinching) syncScrollPosition();
        }}
        onTouchMove={(event) => {
          if (!viewportInteractive) return;
          measurePinchGesture([...event.nativeEvent.touches], pinchSessionRef.current, (pinch) => {
            const previous = pinchGestureRef.current;
            pinchGestureRef.current = pinch;
            setIsPinching(pinch !== undefined);
            if (!pinch || !previous) return;
            zoomAt(pinch.focalPoint, pinch.distance / previous.distance);
          });
        }}
        onTouchStart={(event) => {
          const session = pinchSessionRef.current + 1;
          pinchSessionRef.current = session;
          measurePinchGesture([...event.nativeEvent.touches], session, (pinch) => {
            pinchGestureRef.current = pinch;
            setIsPinching(pinch !== undefined);
          });
        }}
        style={{ height, overflow: 'hidden', width }}
        testID={testID}
      >
        <NativeScrollView
          ref={horizontalScrollRef}
          disableScrollViewPanResponder
          testID={testID ? `${testID}-horizontal-scroll` : undefined}
          horizontal
          scrollEnabled={viewportInteractive && activeItemGestures === 0 && !isPinching}
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator
          style={{ height, width }}
          onMomentumScrollEnd={(event) =>
            handleNativeScrollEnded('x', event.nativeEvent.contentOffset.x)
          }
          onScroll={(event) => handleNativeScroll('x', event.nativeEvent.contentOffset.x)}
          onScrollBeginDrag={(event) =>
            handleNativeScrollBegan('x', event.nativeEvent.contentOffset.x)
          }
        >
          <NativeScrollView
            ref={verticalScrollRef}
            disableScrollViewPanResponder
            testID={testID ? `${testID}-vertical-scroll` : undefined}
            scrollEnabled={viewportInteractive && activeItemGestures === 0 && !isPinching}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator
            style={{ height, width: scrollMapping.horizontal.contentSize }}
            onMomentumScrollEnd={(event) =>
              handleNativeScrollEnded('y', event.nativeEvent.contentOffset.y)
            }
            onScroll={(event) => handleNativeScroll('y', event.nativeEvent.contentOffset.y)}
            onScrollBeginDrag={(event) =>
              handleNativeScrollBegan('y', event.nativeEvent.contentOffset.y)
            }
          >
            <NativeView
              style={{
                height: scrollMapping.vertical.contentSize,
                width: scrollMapping.horizontal.contentSize,
              }}
            >
              {Platform.OS === 'web' && viewportInteractive ? (
                <NativeView
                  accessible={false}
                  onResponderGrant={(event) => {
                    dragPanRef.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
                  }}
                  onResponderMove={(event) => {
                    const previous = dragPanRef.current;
                    if (!previous) return;
                    const next = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
                    dragPanRef.current = next;
                    pan({ x: next.x - previous.x, y: next.y - previous.y });
                  }}
                  onResponderRelease={() => {
                    dragPanRef.current = undefined;
                  }}
                  onResponderTerminate={() => {
                    dragPanRef.current = undefined;
                  }}
                  onStartShouldSetResponderCapture={() => true}
                  style={fillStyle}
                  testID={testID ? `${testID}-background` : undefined}
                />
              ) : null}
              {renderWorldLayer ? (
                <NativeView pointerEvents="box-none" style={fillStyle}>
                  {renderWorldLayer({
                    height: scrollMapping.vertical.contentSize,
                    origin: {
                      x: scrollMapping.horizontal.origin,
                      y: scrollMapping.vertical.origin,
                    },
                    pixelsPerUnitX: viewport.pixelsPerUnitX,
                    pixelsPerUnitY: viewport.pixelsPerUnitY,
                    width: scrollMapping.horizontal.contentSize,
                  })}
                </NativeView>
              ) : null}
              {visibleItems.map((item) => {
                const position = worldToViewport(
                  { x: item.x, y: item.y },
                  { ...viewport, offsetX: 0, offsetY: 0 },
                );
                return (
                  <NativeView
                    key={item.id}
                    style={{
                      height: item.height * viewport.pixelsPerUnitY,
                      left: position.x + scrollMapping.horizontal.origin,
                      position: 'absolute',
                      top: position.y + scrollMapping.vertical.origin,
                      width: item.width * viewport.pixelsPerUnitX,
                    }}
                  >
                    {renderItem(item)}
                  </NativeView>
                );
              })}
            </NativeView>
          </NativeScrollView>
        </NativeScrollView>
        {viewportInteractive && viewportControls === 'visible' ? (
          <NativeView accessibilityLabel="Viewport controls" style={controlsStyle}>
            <NativePressable
              accessibilityLabel="Pan left"
              accessibilityRole="button"
              onPress={() => pan({ x: 48, y: 0 })}
            >
              <NativeText>←</NativeText>
            </NativePressable>
            <NativePressable
              accessibilityLabel="Pan right"
              accessibilityRole="button"
              onPress={() => pan({ x: -48, y: 0 })}
            >
              <NativeText>→</NativeText>
            </NativePressable>
            <NativePressable
              accessibilityLabel="Pan up"
              accessibilityRole="button"
              onPress={() => pan({ x: 0, y: 48 })}
            >
              <NativeText>↑</NativeText>
            </NativePressable>
            <NativePressable
              accessibilityLabel="Pan down"
              accessibilityRole="button"
              onPress={() => pan({ x: 0, y: -48 })}
            >
              <NativeText>↓</NativeText>
            </NativePressable>
            <NativePressable
              accessibilityLabel="Zoom in"
              accessibilityRole="button"
              onPress={() => zoomAt({ x: width / 2, y: height / 2 }, 1.2)}
            >
              <NativeText>+</NativeText>
            </NativePressable>
            <NativePressable
              accessibilityLabel="Zoom out"
              accessibilityRole="button"
              onPress={() => zoomAt({ x: width / 2, y: height / 2 }, 1 / 1.2)}
            >
              <NativeText>−</NativeText>
            </NativePressable>
          </NativeView>
        ) : null}
      </NativeView>
    </ScrollGestureLockContext.Provider>
  );
}

const fillStyle = { bottom: 0, left: 0, position: 'absolute' as const, right: 0, top: 0 };
const controlsStyle = { bottom: 8, gap: 4, position: 'absolute' as const, right: 8 };
const VIEWPORT_NUMERIC_TOLERANCE = Number.EPSILON * 1024;

/*** Builds the initial world position and independent scales for uncontrolled rendering. */
function createInitialViewport(
  width: number,
  height: number,
  zoom: number,
  viewport: GridViewProps['defaultViewport'],
): GridViewport {
  return {
    height,
    offsetX: viewport?.offsetX ?? 0,
    offsetY: viewport?.offsetY ?? 0,
    pixelsPerUnitX: viewport?.pixelsPerUnitX ?? zoom,
    pixelsPerUnitY: viewport?.pixelsPerUnitY ?? zoom,
    width,
  };
}

/*** Uses the rendered content extent as the default finite world boundary. */
function createContentConstraints(
  contentWidth: number,
  contentHeight: number,
): GridViewportConstraints {
  return { world: { height: contentHeight, width: contentWidth, x: 0, y: 0 } };
}

/*** Maps engine-constrained world offsets to nonnegative native scroll coordinates. */
function createScrollMapping(
  viewport: GridViewport,
  constraints: GridViewportConstraints,
): ScrollMapping {
  const horizontalMinimum = constrainViewport(
    { ...viewport, offsetX: -Number.MAX_SAFE_INTEGER },
    constraints,
  ).offsetX;
  const horizontalMaximum = constrainViewport(
    { ...viewport, offsetX: Number.MAX_SAFE_INTEGER },
    constraints,
  ).offsetX;
  const verticalMinimum = constrainViewport(
    { ...viewport, offsetY: -Number.MAX_SAFE_INTEGER },
    constraints,
  ).offsetY;
  const verticalMaximum = constrainViewport(
    { ...viewport, offsetY: Number.MAX_SAFE_INTEGER },
    constraints,
  ).offsetY;
  return {
    horizontal: createScrollAxisMapping({
      maximum: horizontalMaximum,
      minimum: horizontalMinimum,
      offset: viewport.offsetX,
      scale: viewport.pixelsPerUnitX,
      viewportSize: viewport.width,
    }),
    vertical: createScrollAxisMapping({
      maximum: verticalMaximum,
      minimum: verticalMinimum,
      offset: viewport.offsetY,
      scale: viewport.pixelsPerUnitY,
      viewportSize: viewport.height,
    }),
  };
}

type ScrollAxisMappingInput = Readonly<{
  maximum: number;
  minimum: number;
  offset: number;
  scale: number;
  viewportSize: number;
}>;

/*** Derives a physical scroll axis from the published engine constraint result. */
function createScrollAxisMapping({
  maximum,
  minimum,
  offset,
  scale,
  viewportSize,
}: ScrollAxisMappingInput): ScrollAxisMapping {
  const range = (maximum - minimum) * scale;
  return {
    contentSize: viewportSize + range,
    origin: -minimum * scale,
    position: (offset - minimum) * scale,
  };
}

/*** Compares canonical viewport fields without treating equal proposals as state changes. */
function areViewportsEqual(left: GridViewport, right: GridViewport): boolean {
  return (
    areViewportValuesEqual(left.width, right.width) &&
    areViewportValuesEqual(left.height, right.height) &&
    areViewportValuesEqual(left.offsetX, right.offsetX) &&
    areViewportValuesEqual(left.offsetY, right.offsetY) &&
    areViewportValuesEqual(left.pixelsPerUnitX, right.pixelsPerUnitX) &&
    areViewportValuesEqual(left.pixelsPerUnitY, right.pixelsPerUnitY)
  );
}

/*** Treats machine-scale arithmetic residue as unchanged without rounding real viewport movement. */
function areViewportValuesEqual(left: number, right: number): boolean {
  return Math.abs(left - right) <= VIEWPORT_NUMERIC_TOLERANCE;
}

/*** Skips a rejected controlled focus proposal until its focus or incoming viewport changes. */
function isRepeatedControlledFocusRevealProposal({
  controlled,
  focusedItemId,
  previous,
  sourceViewport,
  viewport,
}: Readonly<{
  controlled: boolean;
  focusedItemId: string | undefined;
  previous: FocusRevealProposal | undefined;
  sourceViewport: GridViewport;
  viewport: GridViewport;
}>): boolean {
  return (
    controlled &&
    focusedItemId !== undefined &&
    previous?.focusedItemId === focusedItemId &&
    areViewportsEqual(previous.sourceViewport, sourceViewport) &&
    areViewportsEqual(previous.viewport, viewport)
  );
}

/*** Extracts a stable two-finger focal point in the measured outer viewport coordinate space. */
function getPinchGesture(
  touches: readonly Readonly<{
    pageX: number;
    pageY: number;
  }>[],
  width: number,
  height: number,
  viewportOrigin: ViewportOrigin,
): PinchGesture | undefined {
  const [first, second] = touches;
  if (!first || !second) return undefined;
  const deltaX = second.pageX - first.pageX;
  const deltaY = second.pageY - first.pageY;
  const distance = Math.hypot(deltaX, deltaY);
  if (!Number.isFinite(distance) || distance === 0) return undefined;
  return {
    distance,
    focalPoint: {
      x: Math.min(width, Math.max(0, (first.pageX + second.pageX) / 2 - viewportOrigin.x)),
      y: Math.min(height, Math.max(0, (first.pageY + second.pageY) / 2 - viewportOrigin.y)),
    },
  };
}
