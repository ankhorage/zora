import React from 'react';
import {
  type LayoutChangeEvent,
  ScrollView as NativeScrollView,
  View as NativeView,
} from 'react-native';

import type { GridViewport } from '@ankhorage/grid-view';

import { GridView } from '../../../grid-view/public';
import {
  createDataTableRowItems,
  resolveDataTableContentHeight,
  resolveDataTableViewportHeight,
} from '../../application/createDataTableRowItems';
import { DATA_TABLE_ROW_GAP } from '../../constants/layout';

const FIXED_ZOOM = { maxX: 1, maxY: 1, minX: 1, minY: 1 } as const;
const DEFAULT_VIEWPORT = { offsetX: 0, offsetY: 0, pixelsPerUnitX: 1, pixelsPerUnitY: 1 } as const;
const NO_MEASUREMENTS: ReadonlyMap<string, number> = new Map();
/** Lets the host bound the table height; without a bound the table keeps its own height. */
const HOST_BOUNDED = { flexShrink: 1, minHeight: 0 } as const;
const subscribeNever = () => () => undefined;
const OVERLAY = { left: 0, position: 'absolute', top: 0 } as const;

/***
 * Renders DataTable rows as virtualized GridView items beneath a header that follows horizontal scrolling.
 * GridView needs a numeric viewport height. Server rendering cannot measure the host, so it renders the rows
 * at their own height; on the client the body is measured first so a host that bounds the height gets a
 * virtualized viewport of that height, and an unbounded host keeps vertical scrolling for itself.
 */
export function DataTableGrid({
  contentWidth,
  emptyContent,
  estimatedRowHeight,
  header,
  renderRow,
  rowIds,
  testID,
  viewportWidth,
}: {
  contentWidth: number;
  estimatedRowHeight: number;
  rowIds: readonly string[];
  viewportWidth: number;
  /** Shown below the header when no row is left to render, so filters stay reachable. */
  emptyContent?: React.ReactNode;
  header?: React.ReactNode;
  testID?: string;
  renderRow: (rowIndex: number) => React.ReactNode;
}) {
  // True while rendering on the server or hydrating, where no layout can be measured yet.
  const isServerRender = React.useSyncExternalStore(
    subscribeNever,
    () => false,
    () => true,
  );
  const [offsetX, setOffsetX] = React.useState(0);
  const [hostHeight, setHostHeight] = React.useState<number | undefined>(undefined);
  const [measuredHeights, setMeasuredHeights] =
    React.useState<ReadonlyMap<string, number>>(NO_MEASUREMENTS);
  const items = React.useMemo(
    () => createDataTableRowItems(rowIds, estimatedRowHeight, measuredHeights, contentWidth),
    [contentWidth, estimatedRowHeight, measuredHeights, rowIds],
  );
  const contentHeight = resolveDataTableContentHeight(items);
  const indexById = React.useMemo(() => new Map(rowIds.map((id, index) => [id, index])), [rowIds]);
  const handleViewportChange = React.useCallback(
    (viewport: GridViewport) => setOffsetX(viewport.offsetX),
    [],
  );
  const handleBodyLayout = React.useCallback((event: LayoutChangeEvent) => {
    const measured = Math.floor(event.nativeEvent.layout.height);
    setHostHeight((current) => (current === measured || measured <= 0 ? current : measured));
  }, []);
  const handleRowLayout = React.useCallback((id: string, layoutHeight: number) => {
    const height = Math.ceil(layoutHeight);
    if (height <= 0) return;
    setMeasuredHeights((current) => {
      if (current.get(id) === height) return current;
      return new Map(current).set(id, height);
    });
  }, []);

  if (rowIds.length === 0) {
    // The grid remounts at its start once rows return, so the header offset restarts with it.
    if (offsetX !== 0) setOffsetX(0);
    return (
      <NativeView style={HOST_BOUNDED}>
        {header ? (
          <NativeScrollView horizontal style={{ flexGrow: 0, width: viewportWidth }}>
            <NativeView style={{ width: contentWidth }}>{header}</NativeView>
          </NativeScrollView>
        ) : null}
        {emptyContent}
      </NativeView>
    );
  }

  return (
    <NativeView style={HOST_BOUNDED}>
      {header ? (
        <NativeView style={{ overflow: 'hidden', width: viewportWidth }}>
          <NativeView style={{ transform: [{ translateX: -offsetX }], width: contentWidth }}>
            {header}
          </NativeView>
        </NativeView>
      ) : null}
      <NativeView
        style={HOST_BOUNDED}
        testID={testID ? `${testID}-body` : undefined}
        onLayout={handleBodyLayout}
      >
        <NativeView style={{ ...HOST_BOUNDED, height: contentHeight, width: viewportWidth }} />
        {hostHeight === undefined && !isServerRender ? null : (
          <NativeView style={OVERLAY}>
            <GridView
              contentHeight={contentHeight}
              contentWidth={contentWidth}
              defaultViewport={DEFAULT_VIEWPORT}
              height={resolveDataTableViewportHeight(contentHeight, hostHeight)}
              items={items}
              overscanPixels={estimatedRowHeight * 4}
              renderItem={(item) => (
                <NativeView
                  style={{ paddingBottom: DATA_TABLE_ROW_GAP, width: item.width }}
                  onLayout={(event: LayoutChangeEvent) =>
                    handleRowLayout(item.id, event.nativeEvent.layout.height)
                  }
                >
                  {renderRow(indexById.get(item.id) ?? 0)}
                </NativeView>
              )}
              testID={testID ? `${testID}-grid` : undefined}
              viewportConstraints={{
                alignmentX: 'start',
                alignmentY: 'start',
                world: { height: contentHeight, width: contentWidth, x: 0, y: 0 },
              }}
              viewportControls="hidden"
              width={viewportWidth}
              zoomLimits={FIXED_ZOOM}
              onViewportChange={handleViewportChange}
            />
          </NativeView>
        )}
      </NativeView>
    </NativeView>
  );
}
