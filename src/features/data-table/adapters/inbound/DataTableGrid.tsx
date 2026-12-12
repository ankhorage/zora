import type { GridViewport } from '@ankhorage/grid-view';
import React from 'react';
import { View as NativeView } from 'react-native';

import { GridView } from '../../../grid-view/public';
import { createDataTableRowItems } from '../../application/createDataTableRowItems';
import { DATA_TABLE_MAX_BODY_HEIGHT } from '../../constants/layout';

const FIXED_ZOOM = { maxX: 1, maxY: 1, minX: 1, minY: 1 } as const;
const DEFAULT_VIEWPORT = { offsetX: 0, offsetY: 0, pixelsPerUnitX: 1, pixelsPerUnitY: 1 } as const;

/*** Renders DataTable rows as virtualized GridView items beneath a header that follows horizontal scrolling. */
export function DataTableGrid({
  contentWidth,
  header,
  renderRow,
  rowHeight,
  rowIds,
  testID,
  viewportWidth,
}: {
  contentWidth: number;
  header?: React.ReactNode;
  renderRow: (rowIndex: number) => React.ReactNode;
  rowHeight: number;
  rowIds: readonly string[];
  testID?: string;
  viewportWidth: number;
}) {
  const [offsetX, setOffsetX] = React.useState(0);
  const items = React.useMemo(
    () => createDataTableRowItems(rowIds, rowHeight, contentWidth),
    [contentWidth, rowHeight, rowIds],
  );
  const indexById = React.useMemo(() => new Map(rowIds.map((id, index) => [id, index])), [rowIds]);
  const handleViewportChange = React.useCallback(
    (viewport: GridViewport) => setOffsetX(viewport.offsetX),
    [],
  );

  return (
    <NativeView>
      {header ? (
        <NativeView style={{ overflow: 'hidden', width: viewportWidth }}>
          <NativeView style={{ transform: [{ translateX: -offsetX }], width: contentWidth }}>
            {header}
          </NativeView>
        </NativeView>
      ) : null}
      <GridView
        contentHeight={rowIds.length * rowHeight}
        contentWidth={contentWidth}
        defaultViewport={DEFAULT_VIEWPORT}
        height={Math.min(rowIds.length * rowHeight, DATA_TABLE_MAX_BODY_HEIGHT)}
        items={items}
        onViewportChange={handleViewportChange}
        overscanPixels={rowHeight * 4}
        renderItem={(item) => renderRow(indexById.get(item.id) ?? 0)}
        testID={testID ? `${testID}-grid` : undefined}
        viewportControls="hidden"
        width={viewportWidth}
        zoomLimits={FIXED_ZOOM}
      />
    </NativeView>
  );
}
