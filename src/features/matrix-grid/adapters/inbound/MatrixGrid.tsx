import React from 'react';
import { Pressable as NativePressable, Platform, StyleSheet, View } from 'react-native';

import {
  getMatrixCellPlacement,
  getVisibleMatrixCells,
  type GridMatrixCellPlacement,
  type GridViewport,
} from '@ankhorage/grid-view';
import { isRecord } from '@ankhorage/utility/object';

import type { MatrixGridProps } from '../../../../types/matrix-grid';
import { GridView } from '../../../grid-view/public';
import { resolveSelectionEventIntent } from '../../../selection/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { createMatrixGridSparseIndex } from '../../application/createMatrixGridSparseIndex';
import { resolveMatrixGridContentSize } from '../../application/resolveMatrixGridContentSize';
import { resolveMatrixGridSelection } from '../../application/resolveMatrixGridSelection';

import { MatrixGridKeyboardProxy } from './MatrixGridKeyboardProxy';
import { useMatrixGridKeyboardFocus } from './useMatrixGridKeyboardFocus';

/*** Compose the canonical GridView around released sparse matrix placement and culling geometry. */
function MatrixGridInner({
  accessibilityLabel = 'Matrix grid',
  cells,
  height,
  interactionPolicy,
  layout,
  onSelectionChange,
  onViewportChange,
  overscanPixels = 160,
  protectedCellIds = [],
  readOnly = false,
  renderCell,
  selectedCellIds = [],
  selectionMode = 'single',
  testID,
  viewport: controlledViewport,
  width,
  zoomX = 1,
  zoomY = 1,
}: MatrixGridProps) {
  const { theme } = useZoraTheme();
  const contentSize = React.useMemo(() => resolveMatrixGridContentSize(layout), [layout]);
  const initialViewport = React.useMemo<GridViewport>(
    () => ({ height, offsetX: 0, offsetY: 0, pixelsPerUnitX: zoomX, pixelsPerUnitY: zoomY, width }),
    [height, width, zoomX, zoomY],
  );
  const [uncontrolledViewport, setUncontrolledViewport] = React.useState(initialViewport);
  const viewport = controlledViewport ?? uncontrolledViewport;
  const sparseIndex = React.useMemo(
    () => createMatrixGridSparseIndex(layout, cells),
    [cells, layout],
  );
  const cellPlacements = React.useMemo(
    () => getVisibleMatrixCells(layout, cells, viewport, overscanPixels),
    [cells, layout, overscanPixels, viewport],
  );
  const [visibleIds, setVisibleIds] = React.useState<readonly string[]>([]);
  const anchorId = React.useRef<null | string>(null);
  const protectedCellIdSet = React.useMemo(() => new Set(protectedCellIds), [protectedCellIds]);
  const isNavigable = React.useCallback(
    (id: string) => !protectedCellIdSet.has(id),
    [protectedCellIdSet],
  );

  const handleViewportChange = React.useCallback(
    (proposal: GridViewport) => {
      if (controlledViewport === undefined) setUncontrolledViewport(proposal);
      onViewportChange?.(proposal);
    },
    [controlledViewport, onViewportChange],
  );

  const activateCell = React.useCallback(
    (cell: GridMatrixCellPlacement, event: unknown) => {
      if (interactionPolicy === 'passive' || readOnly || protectedCellIdSet.has(cell.id)) return;
      const intent = isRangeSelectionEvent(event)
        ? 'range'
        : resolveSelectionEventIntent(event, 'pointer');
      onSelectionChange?.(
        resolveMatrixGridSelection(
          sparseIndex.entries,
          selectedCellIds,
          cell.id,
          anchorId.current,
          intent,
          selectionMode,
          protectedCellIdSet,
        ),
      );
      if (intent !== 'range') anchorId.current = cell.id;
    },
    [
      interactionPolicy,
      onSelectionChange,
      readOnly,
      selectedCellIds,
      selectionMode,
      sparseIndex.entries,
      protectedCellIdSet,
    ],
  );
  const handleKeyboardNavigation = React.useCallback(
    (targetId: string, originId: string, shiftKey: boolean) => {
      anchorId.current ??= originId;
      if (!shiftKey) return;
      const cell = sparseIndex.cellById.get(targetId);
      if (cell) activateCell(getMatrixCellPlacement(layout, cell), { shiftKey: true });
    },
    [activateCell, layout, sparseIndex],
  );
  const keyboard = useMatrixGridKeyboardFocus(
    sparseIndex,
    interactionPolicy === 'passive',
    visibleIds,
    isNavigable,
    handleKeyboardNavigation,
  );
  const focusedPlacement = React.useMemo(() => {
    const focusedCell =
      keyboard.focusedId === null ? undefined : sparseIndex.cellById.get(keyboard.focusedId);
    return focusedCell ? getMatrixCellPlacement(layout, focusedCell) : undefined;
  }, [keyboard.focusedId, layout, sparseIndex.cellById]);
  const gridItems = React.useMemo(
    () =>
      focusedPlacement && !cellPlacements.some((cell) => cell.id === focusedPlacement.id)
        ? [...cellPlacements, focusedPlacement]
        : cellPlacements,
    [cellPlacements, focusedPlacement],
  );
  const cellById = React.useMemo(
    () => new Map(gridItems.map((cell) => [cell.id, cell])),
    [gridItems],
  );

  return (
    <View accessibilityLabel={accessibilityLabel}>
      <GridView
        contentHeight={contentSize.height}
        contentWidth={contentSize.width}
        focusedItemId={keyboard.focusedId ?? undefined}
        height={height}
        interactionPolicy={interactionPolicy}
        items={gridItems}
        overscanPixels={0}
        renderItem={(item) => {
          const cell = cellById.get(item.id);
          if (!cell) return null;
          return renderMatrixCell(
            cell,
            selectedCellIds,
            theme.semantics.neutral.divider,
            theme.colors.primary,
            renderCell,
            activateCell,
            keyboard,
            interactionPolicy === 'passive',
            protectedCellIdSet.has(cell.id),
            readOnly,
            testID,
          );
        }}
        testID={testID}
        viewport={viewport}
        width={width}
        onViewportChange={handleViewportChange}
        onVisibleItemIdsChange={setVisibleIds}
      />
    </View>
  );
}

/*** Render one positioned sparse cell with native/web accessible selection semantics. */
function renderMatrixCell(
  cell: GridMatrixCellPlacement,
  selectedCellIds: readonly string[],
  dividerColor: string,
  selectedColor: string,
  renderCell: MatrixGridProps['renderCell'],
  activateCell: (cell: GridMatrixCellPlacement, event: unknown) => void,
  keyboard: ReturnType<typeof useMatrixGridKeyboardFocus>,
  passive: boolean,
  protectedCell: boolean,
  readOnly: boolean,
  testID: string | undefined,
) {
  const selected = selectedCellIds.includes(cell.id);
  const canInteract = keyboard.tabStopId === cell.id;
  return (
    <MatrixGridKeyboardProxy
      onKeyDown={(event) => {
        if (keyboard.onKeyDown(cell.id, event.key, event.shiftKey)) return true;
        if (![' ', 'Enter'].includes(event.key)) return false;
        if (passive || protectedCell || readOnly) return false;
        activateCell(cell, event);
        return true;
      }}
    >
      <NativePressable
        accessibilityActions={[{ name: 'activate' }]}
        accessibilityLabel={`Cell ${cell.id}`}
        accessibilityRole="button"
        accessibilityState={{ disabled: passive || protectedCell, selected }}
        disabled={passive || protectedCell}
        focusable={!protectedCell && (Platform.OS !== 'web' || canInteract)}
        key={cell.id}
        ref={(node) => keyboard.registerCell(cell.id, node)}
        style={[
          styles.cell,
          {
            borderColor: selected || keyboard.focusedId === cell.id ? selectedColor : dividerColor,
            height: '100%',
            width: '100%',
          },
        ]}
        testID={testID === undefined ? undefined : `${testID}-cell-${cell.id}`}
        onAccessibilityAction={() => activateCell(cell, {})}
        onFocus={() => keyboard.onFocus(cell.id)}
        onPress={(event) => activateCell(cell, event)}
      >
        {renderCell(cell)}
      </NativePressable>
    </MatrixGridKeyboardProxy>
  );
}

/*** Recognize range intent without changing the shared replace-or-toggle selection contract. */
function isRangeSelectionEvent(event: unknown): boolean {
  if (!isRecord(event)) return false;
  if (event.shiftKey === true) return true;
  return (
    (isRecord(event.nativeEvent) && event.nativeEvent.shiftKey === true) ||
    (isRecord(event.originalEvent) && event.originalEvent.shiftKey === true)
  );
}

const styles = StyleSheet.create({
  cell: { borderWidth: 1, height: '100%', overflow: 'hidden', width: '100%' },
});

/*** A code-first generic sparse matrix grid; formulas and domain vocabulary remain external. */
export const MatrixGrid = withZoraThemeScope(MatrixGridInner);
