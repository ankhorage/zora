import React from 'react';
import { type LayoutChangeEvent, View as NativeView, Pressable } from 'react-native';

import type { InteractionPolicy } from '@ankhorage/surface';
import { Show } from '@ankhorage/surface/show';

import type {
  DataTableCellContext,
  DataTableCellSpec,
  DataTableColumn,
  DataTableFilterState,
  DataTableProps,
  DataTableRowAction,
} from '../../../../types/data-table';
import type { DataTableFiltering } from '../../../../types/data-table-filtering';
import { IconButton } from '../../../button/public';
import { Card } from '../../../card/public';
import { EmptyState } from '../../../empty-state/public';
import { Checkbox } from '../../../form/checkbox/public';
import { View } from '../../../layout/public';
import { PopoverMenu, type PopoverMenuAction } from '../../../popover-menu/public';
import { SkeletonList } from '../../../skeleton/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';
import { filterDataTableRows } from '../../application/filterDataTableRows';
import { resolveDataTableLayout } from '../../application/resolveDataTableLayout';
import { resolveDataTableRowHeight } from '../../application/resolveDataTableRowHeight';
import { updateDataTableFilters } from '../../application/updateDataTableFilters';
import { DATA_TABLE_ACTIONS_WIDTH } from '../../constants/layout';
import { resolveDataTableCellStyle } from '../../utils/resolveDataTableCellStyle';
import { resolveDataTableRowKey } from '../../utils/resolveDataTableRowKey';
import { resolveDataTableRowPadding } from '../../utils/resolveDataTableRowPadding';
import { resolveDataTableSelectionColumnStyle } from '../../utils/resolveDataTableSelectionColumnStyle';
import { resolveDataTableTextAlign } from '../../utils/resolveDataTableTextAlign';

import { DataTableGrid } from './DataTableGrid';
import { DataTableHeader } from './DataTableHeader';
import { renderDataTableCell } from './renderDataTableCell';
import { renderDataTableColumnFilter } from './renderDataTableColumnFilter';
/***
 * Displays structured tabular data with responsive columns, optional column value filters and optional
 * controlled row selection. Column headers stay above a scrolling body when the host bounds the table
 * height, for example with a flex parent of fixed height; an unbounded table scrolls with its page.
 */
export const DataTable = withZoraThemeScope(DataTableInner);

function resolveAccessorValue<TRow extends object>(row: TRow, column: DataTableColumn<TRow>) {
  if (column.accessor === undefined) {
    return undefined;
  }

  return row[column.accessor];
}

function renderDefaultCell(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (typeof value === 'bigint') return value.toString();
  return value instanceof Date ? value.toLocaleDateString() : '—';
}

/** Identifies portable cells that manage their own interaction rather than activating a row. */
function isInteractivePortableCell<TRow extends object>(cell: DataTableCellSpec<TRow>): boolean {
  return (
    cell.kind === 'action' ||
    cell.kind === 'link' ||
    (cell.kind === 'stack' && cell.children.some((child) => isInteractivePortableCell(child)))
  );
}

function createCellContext<TRow extends object>(
  column: DataTableColumn<TRow>,
  row: TRow,
  rowIndex: number,
): DataTableCellContext<TRow> {
  return {
    column,
    row,
    rowIndex,
    value: resolveAccessorValue(row, column),
  };
}

function renderCell<TRow extends object>(
  column: DataTableColumn<TRow>,
  row: TRow,
  rowIndex: number,
  rowId: string,
  onAction: DataTableProps<TRow>['onAction'],
  interactionPolicy: InteractionPolicy | undefined,
  timeZone: string | undefined,
) {
  const context = createCellContext(column, row, rowIndex);
  if (column.renderCell) return column.renderCell(context);
  if (column.cell)
    return renderDataTableCell(column.cell, row, rowId, onAction, interactionPolicy, timeZone);
  return renderDefaultCell(context.value);
}

function renderTableCell<TRow extends object>(
  column: DataTableColumn<TRow>,
  row: TRow,
  rowIndex: number,
  rowId: string,
  onAction: DataTableProps<TRow>['onAction'],
  interactionPolicy: InteractionPolicy | undefined,
  timeZone: string | undefined,
) {
  if (column.renderCell || column.cell)
    return renderCell(column, row, rowIndex, rowId, onAction, interactionPolicy, timeZone);

  return (
    <Text align={resolveDataTableTextAlign(column.align)} variant="bodySmall">
      {renderDefaultCell(resolveAccessorValue(row, column))}
    </Text>
  );
}

/*** Applies a single row checkbox change to controlled DataTable selection. */
function resolveNextSelectedRowIds(
  selectedRowIds: readonly string[],
  rowId: string,
  selected: boolean,
): readonly string[] {
  return selected
    ? [...new Set([...selectedRowIds, rowId])]
    : selectedRowIds.filter((selectedRowId) => selectedRowId !== rowId);
}

/*** Applies the header checkbox change to the currently visible DataTable rows. */
function resolveNextVisibleSelection(
  selectedRowIds: readonly string[],
  visibleRowIds: readonly string[],
  selected: boolean,
): readonly string[] {
  const visibleRowIdSet = new Set(visibleRowIds);
  return selected
    ? [...new Set([...selectedRowIds, ...visibleRowIds])]
    : selectedRowIds.filter((selectedRowId) => !visibleRowIdSet.has(selectedRowId));
}

/** Emits both the established controlled callback and its portable manifest event counterpart. */
function emitSelectionChange<TRow extends object>(
  selectedRowIds: readonly string[],
  onSelectedRowIdsChange: DataTableProps<TRow>['onSelectedRowIdsChange'],
  onSelectionChange: DataTableProps<TRow>['onSelectionChange'],
): void {
  onSelectedRowIdsChange?.(selectedRowIds);
  onSelectionChange?.({ selectedRowIds });
}

/*** Maps row-scoped DataTable actions into the shared PopoverMenu action contract. */
function mapRowActions<TRow extends object>(
  row: TRow,
  actions: readonly DataTableRowAction<TRow>[],
): readonly PopoverMenuAction[] {
  return actions.map((action) => ({
    description: action.description,
    disabled: action.disabled,
    icon: action.icon,
    id: action.id,
    intent: action.intent,
    onPress: action.onPress ? () => action.onPress?.(row) : undefined,
    title: action.title,
  }));
}

/*** Renders the row action trigger and anchored PopoverMenu when actions exist. */
function renderRowActions<TRow extends object>({
  row,
  rowIndex,
  rowActions,
  testID,
  interactionPolicy,
}: {
  row: TRow;
  rowActions: DataTableProps<TRow>['rowActions'];
  rowIndex: number;
  interactionPolicy?: InteractionPolicy;
  testID?: string;
}): React.ReactNode {
  const actions = rowActions?.(row, rowIndex) ?? [];

  if (actions.length === 0) {
    return null;
  }

  return (
    <PopoverMenu
      actions={mapRowActions(row, actions)}
      interactionPolicy={interactionPolicy}
      testID={testID ? `${testID}-row-actions-${rowIndex}` : undefined}
      trigger={({ toggle }) => (
        <IconButton
          icon={{ name: 'ellipsis-horizontal' }}
          interactionPolicy={interactionPolicy}
          label="Row actions"
          size="s"
          variant="ghost"
          onPress={toggle}
        />
      )}
    />
  );
}

type DataTablePresentationProps<TRow extends object> = DataTableProps<TRow> & {
  containerWidth: number | undefined;
  filtering: DataTableFiltering<TRow>;
};

/*** Resolves the filtered rows, their stable identities and the controlled checkbox-selection state. */
function useDataTableSelectionState<TRow extends object>({
  columns,
  filters,
  rows,
  rowId,
  rowKey,
  selectedRowIds,
  onSelectedRowIdsChange,
  onSelectionChange,
  interactionPolicy,
}: Pick<
  DataTableProps<TRow>,
  | 'columns'
  | 'filters'
  | 'interactionPolicy'
  | 'onSelectedRowIdsChange'
  | 'onSelectionChange'
  | 'rowId'
  | 'rowKey'
  | 'rows'
  | 'selectedRowIds'
>) {
  // Identities and indexes come from the unfiltered rows, so filtering never changes them.
  const identified = React.useMemo(
    () =>
      rows.map((row, rowIndex) => ({
        id: resolveDataTableRowKey(row, rowIndex, rowKey, rowId),
        row,
        rowIndex,
      })),
    [rowId, rowKey, rows],
  );
  const entries = React.useMemo(
    () => filterDataTableRows(identified, columns, filters ?? {}),
    [columns, filters, identified],
  );
  const rowIds = React.useMemo(() => entries.map((entry) => entry.id), [entries]);
  const controlledSelectedRowIds = selectedRowIds ?? [];
  return {
    entries,
    rowIds,
    controlledSelectedRowIds,
    selectedRowIdSet: new Set(controlledSelectedRowIds),
    selectionEnabled: selectedRowIds !== undefined,
    selectionDisabled:
      interactionPolicy === 'passive' ||
      (onSelectedRowIdsChange === undefined && onSelectionChange === undefined),
  };
}

/*** Presents rows as a virtualized table whose header, selection, actions and cells share one GridView layout. */
function DataTableDesktop<TRow extends object>({
  columns,
  containerWidth,
  rows,
  rowActions,
  rowId,
  rowKey,
  onAction,
  activeRowId,
  selectedRowIds,
  onSelectedRowIdsChange,
  onSelectionChange,
  onRowActivate,
  sort,
  onSortChange,
  density,
  emptyDescription,
  emptyTitle,
  filtering,
  testID,
  timeZone,
  interactionPolicy,
}: DataTablePresentationProps<TRow>) {
  const padding = resolveDataTableRowPadding(density ?? 'comfortable');
  const {
    entries,
    rowIds,
    controlledSelectedRowIds,
    selectedRowIdSet,
    selectionEnabled,
    selectionDisabled,
  } = useDataTableSelectionState({
    columns,
    filters: filtering.filters,
    rows,
    rowId,
    rowKey,
    selectedRowIds,
    onSelectedRowIdsChange,
    onSelectionChange,
    interactionPolicy,
  });
  const hasRowActions = rows.some((row, rowIndex) => (rowActions?.(row, rowIndex).length ?? 0) > 0);
  const layout = resolveDataTableLayout({
    columns,
    containerWidth,
    hasActions: hasRowActions,
    hasSelection: selectionEnabled,
  });
  const rowHeight = resolveDataTableRowHeight({
    density: density ?? 'comfortable',
    detailColumnCount: 0,
    hasSelection: selectionEnabled,
    presentation: 'table',
  });
  const selection = selectionEnabled
    ? {
        allVisibleSelected:
          rowIds.length > 0 && rowIds.every((currentRowId) => selectedRowIdSet.has(currentRowId)),
        disabled: selectionDisabled,
        onAllVisibleSelectedChange: (selected: boolean) => {
          if (selectionDisabled) return;
          emitSelectionChange(
            resolveNextVisibleSelection(controlledSelectedRowIds, rowIds, selected),
            onSelectedRowIdsChange,
            onSelectionChange,
          );
        },
      }
    : undefined;

  /** Renders one table row; GridView mounts it only while it is inside the viewport. */
  const renderRow = (position: number): React.ReactNode => {
    const entry = entries.at(position);
    if (entry === undefined) return null;
    const { id: currentRowId, row, rowIndex } = entry;
    const selected = selectedRowIdSet.has(currentRowId);
    const active = activeRowId === currentRowId;
    const cells = columns.map((column) => {
      const cell = (
        <View px={padding.px} py={padding.py} style={resolveDataTableCellStyle(column, layout)}>
          {renderTableCell(
            column,
            row,
            rowIndex,
            currentRowId,
            onAction,
            interactionPolicy,
            timeZone,
          )}
        </View>
      );
      const hasIndependentInteraction = column.cell && isInteractivePortableCell(column.cell);

      return onRowActivate && !hasIndependentInteraction ? (
        <Pressable
          accessibilityLabel={column === columns[0] ? `Activate row ${currentRowId}` : undefined}
          accessibilityRole={column === columns[0] ? 'button' : undefined}
          disabled={interactionPolicy === 'passive'}
          key={column.id}
          onPress={() => onRowActivate({ rowId: currentRowId })}
        >
          {cell}
        </Pressable>
      ) : (
        <React.Fragment key={column.id}>{cell}</React.Fragment>
      );
    });

    return (
      <View
        bg={active ? 'subtle' : 'surface'}
        borderColor={active ? 'primary' : 'border'}
        borderWidth={1}
        radius="m"
        style={{ width: layout.contentWidth }}
        testID={testID ? `${testID}-row-${rowIndex}` : undefined}
      >
        <View align="center" direction="row">
          {selectionEnabled ? (
            <View px={padding.px} style={resolveDataTableSelectionColumnStyle()}>
              <Checkbox
                accessibilityLabel={`Select row ${currentRowId}`}
                checked={selected}
                disabled={selectionDisabled}
                interactionPolicy={interactionPolicy}
                onCheckedChange={(nextSelected) => {
                  if (selectionDisabled) return;
                  emitSelectionChange(
                    resolveNextSelectedRowIds(controlledSelectedRowIds, currentRowId, nextSelected),
                    onSelectedRowIdsChange,
                    onSelectionChange,
                  );
                }}
              />
            </View>
          ) : null}
          <View align="center" direction="row">
            {cells}
          </View>
          {hasRowActions ? (
            <View
              px={padding.px}
              style={{ alignItems: 'flex-end', width: DATA_TABLE_ACTIONS_WIDTH }}
            >
              {renderRowActions({ row, rowActions, rowIndex, testID, interactionPolicy })}
            </View>
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <DataTableGrid
      contentWidth={layout.contentWidth}
      emptyContent={<EmptyState description={emptyDescription} title={emptyTitle} />}
      estimatedRowHeight={rowHeight}
      header={
        <DataTableHeader
          columns={columns}
          density={density}
          filtering={filtering}
          hasRowActions={hasRowActions}
          interactionPolicy={interactionPolicy}
          layout={layout}
          selection={selection}
          sort={sort}
          onSortChange={onSortChange}
        />
      }
      renderRow={renderRow}
      rowIds={rowIds}
      testID={testID}
      viewportWidth={layout.viewportWidth}
    />
  );
}

/*** Presents rows as a virtualized compact list of cards positioned by the same GridView foundation. */
function DataTableMobile<TRow extends object>({
  columns,
  containerWidth,
  rows,
  rowActions,
  rowId,
  rowKey,
  activeRowId,
  selectedRowIds,
  onSelectedRowIdsChange,
  onSelectionChange,
  onRowActivate,
  onAction,
  emptyDescription,
  emptyTitle,
  filtering,
  testID,
  timeZone,
  interactionPolicy,
}: DataTablePresentationProps<TRow>) {
  const [primaryColumn, ...detailColumns] = columns;
  const {
    entries,
    rowIds,
    controlledSelectedRowIds,
    selectedRowIdSet,
    selectionEnabled,
    selectionDisabled,
  } = useDataTableSelectionState({
    columns,
    filters: filtering.filters,
    rows,
    rowId,
    rowKey,
    selectedRowIds,
    onSelectedRowIdsChange,
    onSelectionChange,
    interactionPolicy,
  });
  const rowHeight = resolveDataTableRowHeight({
    density: 'comfortable',
    detailColumnCount: detailColumns.length,
    hasSelection: selectionEnabled,
    presentation: 'list',
  });
  const viewportWidth = containerWidth ?? 320;
  const filterColumns = columns.filter(
    (column) => column.filterable && column.accessor !== undefined,
  );
  // The compact list has no column headers, so its filters sit in one bar above the cards.
  const filterBar =
    filterColumns.length === 0 ? undefined : (
      <View direction="row" gap="s" style={{ flexWrap: 'wrap' }}>
        {filterColumns.map((column) => (
          <View align="center" direction="row" gap="xxs" key={column.id}>
            <Text emphasis="muted" variant="caption" weight="semiBold">
              {column.header}
            </Text>
            {renderDataTableColumnFilter(column, filtering, true)}
          </View>
        ))}
      </View>
    );

  /** Renders one compact-list row; GridView mounts it only while it is inside the viewport. */
  const renderRow = (position: number): React.ReactNode => {
    const entry = entries.at(position);
    if (entry === undefined) return null;
    const { id: currentRowId, row, rowIndex } = entry;
    const active = activeRowId === currentRowId;
    const hasIndependentInteraction = columns.some(
      (column) => column.cell && isInteractivePortableCell(column.cell),
    );
    const activationColumnId = columns.find(
      (column) => !column.cell || !isInteractivePortableCell(column.cell),
    )?.id;
    const renderMobileCell = (column: DataTableColumn<TRow>, content: React.ReactNode) =>
      onRowActivate &&
      hasIndependentInteraction &&
      (!column.cell || !isInteractivePortableCell(column.cell)) ? (
        <Pressable
          accessibilityLabel={
            column.id === activationColumnId ? `Activate row ${currentRowId}` : undefined
          }
          accessibilityRole={column.id === activationColumnId ? 'button' : undefined}
          disabled={interactionPolicy === 'passive'}
          onPress={() => onRowActivate({ rowId: currentRowId })}
        >
          {content}
        </Pressable>
      ) : (
        content
      );
    const title = primaryColumn
      ? renderMobileCell(
          primaryColumn,
          renderCell(
            primaryColumn,
            row,
            rowIndex,
            currentRowId,
            onAction,
            interactionPolicy,
            timeZone,
          ),
        )
      : `Row ${rowIndex + 1}`;
    const actions = renderRowActions({ row, rowActions, rowIndex, testID, interactionPolicy });
    const card = (
      <Card
        compact
        accessibilityLabel={
          onRowActivate && !hasIndependentInteraction ? `Activate row ${currentRowId}` : undefined
        }
        actions={onRowActivate ? undefined : actions}
        interactionPolicy={interactionPolicy}
        testID={testID ? `${testID}-card-${rowIndex}` : undefined}
        title={title}
        tone={active ? 'subtle' : undefined}
        onPress={
          onRowActivate && !hasIndependentInteraction
            ? () => onRowActivate({ rowId: currentRowId })
            : undefined
        }
      >
        <View gap="s">
          {detailColumns.map((column) => (
            <View gap="xxs" key={column.id}>
              <Text emphasis="muted" variant="caption" weight="semiBold">
                {column.header}
              </Text>
              {renderMobileCell(
                column,
                column.renderCell || column.cell ? (
                  renderCell(
                    column,
                    row,
                    rowIndex,
                    currentRowId,
                    onAction,
                    interactionPolicy,
                    timeZone,
                  )
                ) : (
                  <Text variant="bodySmall">
                    {renderDefaultCell(resolveAccessorValue(row, column))}
                  </Text>
                ),
              )}
            </View>
          ))}
        </View>
      </Card>
    );

    return (
      <View gap="s" style={{ width: viewportWidth }}>
        {onRowActivate && actions ? (
          <View align="flex-start" direction="row" gap="xs">
            <View flex={1}>{card}</View>
            {actions}
          </View>
        ) : (
          card
        )}
        {selectionEnabled ? (
          <Checkbox
            accessibilityLabel={`Select row ${currentRowId}`}
            checked={selectedRowIdSet.has(currentRowId)}
            disabled={selectionDisabled}
            interactionPolicy={interactionPolicy}
            onCheckedChange={(nextSelected) => {
              if (selectionDisabled) return;
              emitSelectionChange(
                resolveNextSelectedRowIds(controlledSelectedRowIds, currentRowId, nextSelected),
                onSelectedRowIdsChange,
                onSelectionChange,
              );
            }}
          />
        ) : null}
      </View>
    );
  };

  return (
    <DataTableGrid
      contentWidth={viewportWidth}
      emptyContent={<EmptyState description={emptyDescription} title={emptyTitle} />}
      estimatedRowHeight={rowHeight}
      header={filterBar}
      renderRow={renderRow}
      rowIds={rowIds}
      testID={testID}
      viewportWidth={viewportWidth}
    />
  );
}

function DataTableInner<TRow extends object>({
  themeId: _themeId,
  mode: _mode,
  rows,
  loading = false,
  loadingRows = 5,
  emptyTitle = 'No data',
  emptyDescription = 'There are no rows to display.',
  testID,
  density = 'comfortable',
  filters,
  interactionPolicy,
  onFilterChange,
  ...props
}: DataTableProps<TRow>) {
  const [uncontrolledFilters, setUncontrolledFilters] = React.useState<DataTableFilterState>({});
  const resolvedFilters = filters ?? uncontrolledFilters;
  const [containerWidth, setContainerWidth] = React.useState<number | undefined>(undefined);
  const handleLayout = React.useCallback((event: LayoutChangeEvent) => {
    const measured = Math.floor(event.nativeEvent.layout.width);
    setContainerWidth((current) => (current === measured || measured <= 0 ? current : measured));
  }, []);

  if (loading) {
    return <SkeletonList rows={loadingRows} testID={testID} variant="card" />;
  }

  if (rows.length === 0) {
    return <EmptyState description={emptyDescription} title={emptyTitle} />;
  }

  const filtering: DataTableFiltering<TRow> = {
    filters: resolvedFilters,
    interactionPolicy,
    rows,
    testID,
    onChange: (columnId, values) => {
      if (interactionPolicy === 'passive') return;
      const next = updateDataTableFilters(resolvedFilters, columnId, values);
      setUncontrolledFilters(next);
      onFilterChange?.({ columnId, filters: next, values });
    },
  };

  const tableProps: DataTablePresentationProps<TRow> = {
    ...props,
    containerWidth,
    filtering,
    density,
    emptyDescription,
    emptyTitle,
    interactionPolicy,
    loading,
    loadingRows,
    rows,
    testID,
  };

  return (
    <NativeView style={{ flexShrink: 1, minHeight: 0 }} testID={testID} onLayout={handleLayout}>
      <Show fallback={<DataTableMobile {...tableProps} />} when={{ base: false, md: true }}>
        <DataTableDesktop {...tableProps} />
      </Show>
    </NativeView>
  );
}
