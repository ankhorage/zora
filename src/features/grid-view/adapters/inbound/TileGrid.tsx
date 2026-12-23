import React from 'react';
import { View as NativeView } from 'react-native';

import type { GridViewport } from '@ankhorage/grid-view';

import type { TileGridProps } from '../../../../types/grid-view';
import { layoutTileGrid } from '../../application/layoutTileGrid';

import { GridView } from './GridView';

/*** Composes a responsive, virtualized tile presentation over the generic GridView renderer. */
export function TileGrid({
  items,
  width,
  height = 440,
  tileSize = 120,
  gap = 12,
  zoom = 1,
  viewport,
  defaultViewport,
  viewportAlignment,
  viewportConstraints,
  viewportControls,
  zoomLimits,
  overscanPixels,
  focusedItemId,
  revealPaddingPixels,
  onColumnsChange,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  interactionPolicy,
  testID,
}: TileGridProps) {
  const [measuredWidth, setMeasuredWidth] = React.useState(0);
  const [uncontrolledPixelsPerUnitX, setUncontrolledPixelsPerUnitX] = React.useState(
    () => defaultViewport?.pixelsPerUnitX ?? zoom,
  );
  const resolvedWidth = width ?? measuredWidth;
  const pixelsPerUnitX = viewport?.pixelsPerUnitX ?? uncontrolledPixelsPerUnitX;
  const layout = React.useMemo(
    () => layoutTileGrid(items, resolvedWidth, tileSize, gap, pixelsPerUnitX),
    [gap, items, pixelsPerUnitX, resolvedWidth, tileSize],
  );
  const itemLookup = React.useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);

  const contentWidth = Math.max(resolvedWidth / pixelsPerUnitX, layout.width);
  const constraints = React.useMemo(
    () =>
      viewportConstraints ??
      (viewportAlignment && {
        ...viewportAlignment,
        world: { height: layout.height, width: contentWidth, x: 0, y: 0 },
      }),
    [contentWidth, layout.height, viewportAlignment, viewportConstraints],
  );

  React.useEffect(() => {
    if (resolvedWidth > 0) onColumnsChange?.(layout.columns);
  }, [layout.columns, onColumnsChange, resolvedWidth]);

  const handleViewportChange = React.useCallback(
    (nextViewport: GridViewport) => {
      if (viewport === undefined) setUncontrolledPixelsPerUnitX(nextViewport.pixelsPerUnitX);
      onViewportChange?.(nextViewport);
    },
    [onViewportChange, viewport],
  );

  return (
    <NativeView
      style={{ width, height, overflow: 'hidden' }}
      testID={testID}
      onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
    >
      {resolvedWidth > 0 ? (
        <GridView
          contentHeight={layout.height}
          contentWidth={contentWidth}
          defaultViewport={defaultViewport}
          focusedItemId={focusedItemId}
          height={height}
          interactionPolicy={interactionPolicy}
          items={layout.items}
          overscanPixels={overscanPixels}
          renderItem={(item) => {
            const source = itemLookup.get(item.id);
            return source ? renderItem(source) : null;
          }}
          revealPaddingPixels={revealPaddingPixels}
          viewport={viewport}
          viewportConstraints={constraints}
          viewportControls={viewportControls}
          width={resolvedWidth}
          zoom={zoom}
          zoomLimits={zoomLimits}
          onViewportChange={handleViewportChange}
          onVisibleItemIdsChange={onVisibleItemIdsChange}
        />
      ) : null}
    </NativeView>
  );
}
