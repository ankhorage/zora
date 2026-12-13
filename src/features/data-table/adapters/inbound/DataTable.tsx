import React from 'react';
import {
  type LayoutChangeEvent,
  Linking,
  View as NativeView,
  Pressable,
  type ViewStyle,
} from 'react-native';

import type { InteractionPolicy } from '@ankhorage/surface';
import { Show } from '@ankhorage/surface/show';

import type {
  DataTableCellContext,
  DataTableCellSpec,
  DataTableColumn,
  DataTableColumnAlign,
  DataTableDensity,
  DataTableProps,
  DataTableRowAction,
  DataTableSortDirection,
} from '../../../../types/data-table';
import { Button, IconButton } from '../../../button/public';
import { Card } from '../../../card/public';
import { EmptyState } from '../../../empty-state/public';
import { Checkbox } from '../../../form/checkbox/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { PopoverMenu, type PopoverMenuAction } from '../../../popover-menu/public';
import { SkeletonList } from '../../../skeleton/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text, type TextAlign } from '../../../typography/public';
import type { DataTableLayout } from '../../application/resolveDataTableLayout';
import { resolveDataTableLayout } from '../../application/resolveDataTableLayout';
import { resolveDataTableRowHeight } from '../../application/resolveDataTableRowHeight';
import { DATA_TABLE_ACTIONS_WIDTH, DATA_TABLE_SELECTION_WIDTH } from '../../constants/layout';
import { resolveDataTableRowKey } from '../../utils/resolveDataTableRowKey';

import { DataTableGrid } from './DataTableGrid';
/***
 * Displays structured tabular data with responsive columns and optional controlled row selection.
 */
export const DataTable = withZoraThemeScope(DataTableInner);

function resolveTextAlign(align: DataTableColumnAlign | undefined): TextAlign {
  switch (align) {
    case 'center':
      return 'center';
    case 'end':
      return 'right';
    case 'start':
    default:
      return 'left';
  }
}

function resolveCellJustify(align: DataTableColumnAlign | undefined): ViewStyle['alignItems'] {
  switch (align) {
    case 'center':
      return 'center';
    case 'end':
      return 'flex-end';
    case 'start':
    default:
      return 'flex-start';
  }
}

/*** Resolves the cell width assigned to a column by the shared DataTable layout. */
function resolveCellStyle<TRow extends object>(
  column: DataTableColumn<TRow>,
  layout: DataTableLayout,
): ViewStyle {
  return {
    alignItems: resolveCellJustify(column.align),
    width: layout.columns.find((candidate) => candidate.id === column.id)?.width,
  };
}

/** Resolves the compact, fixed width reserved for the optional selection control. */
function resolveSelectionColumnStyle(): ViewStyle {
  return { alignItems: 'center', flexShrink: 0, width: DATA_TABLE_SELECTION_WIDTH };
}

function resolveRowPadding(density: DataTableDensity) {
  return density === 'compact'
    ? { px: 'm' as const, py: 's' as const }
    : { px: 'm' as const, py: 'm' as const };
}

function resolveAccessorValue<TRow extends object>(row: TRow, column: DataTableColumn<TRow>) {
  if (column.accessor === undefined) {
    return undefined;
  }

  return row[column.accessor];
}

function renderDefaultCell(value: unknown): React.ReactNode {
  if (value === null || value === undefined) {
    return '—';
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }

  if (typeof value === 'bigint') {
    return value.toString();
  }

  if (value instanceof Date) {
    return value.toLocaleDateString();
  }

  return '—';
}

/** Reads a manifest cell field without accepting executable accessor behavior. */
function resolveCellField<TRow extends object>(row: TRow, field: keyof TRow): unknown {
  return Object.getOwnPropertyDescriptor(row, field)?.value;
}

/** Resolves a row value into a string suitable for portable text and URL presentation. */
function resolveCellString(value: unknown): string | undefined {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined;
}

/*** Resolves an untrusted row value to the HTTP(S) URL accepted by the platform navigation boundary. */
function resolveExternalWebsiteUrl(url: string): string | undefined {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:' ? url : undefined;
  } catch {
    return undefined;
  }
}

/** Opens a validated portable website cell through React Native's platform URL boundary. */
function openExternalUrl(url: string): void {
  const externalUrl = resolveExternalWebsiteUrl(url);
  if (externalUrl) {
    void Linking.openURL(externalUrl);
  }
}

/** Renders one serializable manifest cell specification with canonical ZORA primitives. */
function renderPortableCell<TRow extends object>(
  cell: DataTableCellSpec<TRow>,
  row: TRow,
): React.ReactNode {
  switch (cell.kind) {
    case 'image': {
      const source = resolveCellString(resolveCellField(row, cell.source));
      const alt = resolveCellString(resolveCellField(row, cell.alt ?? cell.source));
      return <Image alt={alt} height={32} radius="s" source={source} width={32} />;
    }
    case 'text':
      return (
        <Text variant={cell.variant ?? 'bodySmall'} weight={cell.weight}>
          {renderDefaultCell(resolveCellField(row, cell.value))}
        </Text>
      );
    case 'link': {
      const href = resolveCellString(resolveCellField(row, cell.href));
      const label = resolveCellString(resolveCellField(row, cell.label ?? cell.href)) ?? href;
      const externalUrl = href ? resolveExternalWebsiteUrl(href) : undefined;
      return externalUrl ? (
        <Pressable
          accessibilityRole="link"
          onPress={(event) => {
            event.stopPropagation();
            openExternalUrl(externalUrl);
          }}
        >
          <Text color="primary" variant={cell.variant ?? 'bodySmall'} weight="medium">
            {label}
          </Text>
        </Pressable>
      ) : (
        <Text variant="bodySmall">—</Text>
      );
    }
    case 'stack':
      return (
        <View align={cell.align} direction={cell.direction} gap={cell.gap}>
          {cell.children.map((child, index) => (
            <React.Fragment key={`cell-${index}`}>{renderPortableCell(child, row)}</React.Fragment>
          ))}
        </View>
      );
  }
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
) {
  const context = createCellContext(column, row, rowIndex);
  if (column.renderCell) return column.renderCell(context);
  if (column.cell) return renderPortableCell(column.cell, row);
  return renderDefaultCell(context.value);
}

function renderTableCell<TRow extends object>(
  column: DataTableColumn<TRow>,
  row: TRow,
  rowIndex: number,
) {
  if (column.renderCell) return column.renderCell(createCellContext(column, row, rowIndex));
  if (column.cell) return renderPortableCell(column.cell, row);

  return (
    <Text align={resolveTextAlign(column.align)} variant="bodySmall">
      {renderDefaultCell(resolveAccessorValue(row, column))}
    </Text>
  );
}

function resolveNextSortDirection(
  current: DataTableSortDirection | undefined,
): DataTableSortDirection {
  return current === 'asc' ? 'desc' : 'asc';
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

function DataTableHeader<TRow extends object>({
  columns,
  sort,
  onSortChange,
  density,
  interactionPolicy,
  selection,
  hasRowActions,
  layout,
}: Pick<DataTableProps<TRow>, 'columns' | 'density' | 'onSortChange' | 'sort'> & {
  hasRowActions: boolean;
  layout: DataTableLayout;
  interactionPolicy?: InteractionPolicy;
  selection?: {
    allVisibleSelected: boolean;
    disabled: boolean;
    onAllVisibleSelectedChange: (selected: boolean) => void;
  };
}) {
  const padding = resolveRowPadding(density ?? 'comfortable');
  const passive = interactionPolicy === 'passive';

  return (
    <View
      bg="subtle"
      borderColor="border"
      borderWidth={1}
      radius="m"
      style={{ width: layout.contentWidth }}
    >
      <View align="center" direction="row">
        {selection ? (
          <View px={padding.px} py={padding.py} style={resolveSelectionColumnStyle()}>
            <Checkbox
              accessibilityLabel="Select all visible rows"
              checked={selection.allVisibleSelected}
              disabled={selection.disabled}
              interactionPolicy={interactionPolicy}
              onCheckedChange={selection.onAllVisibleSelectedChange}
            />
          </View>
        ) : null}
        {columns.map((column) => {
          const currentDirection = sort?.columnId === column.id ? sort.direction : undefined;
          const sortable = Boolean(column.sortable && onSortChange);
          const directionLabel =
            currentDirection === undefined ? '' : currentDirection === 'asc' ? ' ↑' : ' ↓';

          return (
            <View
              key={column.id}
              px={padding.px}
              py={padding.py}
              style={resolveCellStyle(column, layout)}
            >
              {sortable ? (
                <Button
                  color="primary"
                  interactionPolicy={interactionPolicy}
                  size="s"
                  variant="ghost"
                  onPress={() => {
                    if (passive) return;

                    onSortChange?.({
                      columnId: column.id,
                      direction: resolveNextSortDirection(currentDirection),
                    });
                  }}
                >
                  {column.header}
                  {directionLabel}
                </Button>
              ) : (
                <Text
                  align={resolveTextAlign(column.align)}
                  emphasis="muted"
                  variant="caption"
                  weight="semiBold"
                >
                  {column.header}
                </Text>
              )}
            </View>
          );
        })}
        {hasRowActions ? (
          <View px={padding.px} py={padding.py} style={{ width: DATA_TABLE_ACTIONS_WIDTH }}>
            <Text align="right" emphasis="muted" variant="caption" weight="semiBold">
              Actions
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

type DataTablePresentationProps<TRow extends object> = DataTableProps<TRow> & {
  containerWidth: number | undefined;
};

/*** Resolves stable row identities and the controlled checkbox-selection state shared by table presentations. */
function useDataTableSelectionState<TRow extends object>({
  rows,
  rowId,
  rowKey,
  selectedRowIds,
  onSelectedRowIdsChange,
  onSelectionChange,
  interactionPolicy,
}: Pick<
  DataTableProps<TRow>,
  | 'interactionPolicy'
  | 'onSelectedRowIdsChange'
  | 'onSelectionChange'
  | 'rowId'
  | 'rowKey'
  | 'rows'
  | 'selectedRowIds'
>) {
  const rowIds = React.useMemo(
    () => rows.map((row, rowIndex) => resolveDataTableRowKey(row, rowIndex, rowKey, rowId)),
    [rowId, rowKey, rows],
  );
  const controlledSelectedRowIds = selectedRowIds ?? [];
  return {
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
  activeRowId,
  selectedRowIds,
  onSelectedRowIdsChange,
  onSelectionChange,
  onRowActivate,
  sort,
  onSortChange,
  density,
  testID,
  interactionPolicy,
}: DataTablePresentationProps<TRow>) {
  const padding = resolveRowPadding(density ?? 'comfortable');
  const {
    rowIds,
    controlledSelectedRowIds,
    selectedRowIdSet,
    selectionEnabled,
    selectionDisabled,
  } = useDataTableSelectionState({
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
        allVisibleSelected: rowIds.every((currentRowId) => selectedRowIdSet.has(currentRowId)),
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
  const renderRow = (rowIndex: number): React.ReactNode => {
    const row = rows.at(rowIndex);
    const currentRowId = rowIds.at(rowIndex);
    if (row === undefined || currentRowId === undefined) return null;
    const selected = selectedRowIdSet.has(currentRowId);
    const active = activeRowId === currentRowId;
    const cells = columns.map((column) => (
      <View
        key={column.id}
        px={padding.px}
        py={padding.py}
        style={resolveCellStyle(column, layout)}
      >
        {renderTableCell(column, row, rowIndex)}
      </View>
    ));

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
            <View px={padding.px} style={resolveSelectionColumnStyle()}>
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
          {onRowActivate ? (
            <Pressable
              accessibilityLabel={`Activate row ${currentRowId}`}
              accessibilityRole="button"
              disabled={interactionPolicy === 'passive'}
              style={{ alignItems: 'center', flexDirection: 'row' }}
              onPress={() => onRowActivate({ rowId: currentRowId })}
            >
              {cells}
            </Pressable>
          ) : (
            <View align="center" direction="row">
              {cells}
            </View>
          )}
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
      estimatedRowHeight={rowHeight}
      header={
        <DataTableHeader
          columns={columns}
          density={density}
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
  testID,
  interactionPolicy,
}: DataTablePresentationProps<TRow>) {
  const [primaryColumn, ...detailColumns] = columns;
  const {
    rowIds,
    controlledSelectedRowIds,
    selectedRowIdSet,
    selectionEnabled,
    selectionDisabled,
  } = useDataTableSelectionState({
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

  /** Renders one compact-list row; GridView mounts it only while it is inside the viewport. */
  const renderRow = (rowIndex: number): React.ReactNode => {
    const row = rows.at(rowIndex);
    const currentRowId = rowIds.at(rowIndex);
    if (row === undefined || currentRowId === undefined) return null;
    const active = activeRowId === currentRowId;
    const title = primaryColumn ? renderCell(primaryColumn, row, rowIndex) : `Row ${rowIndex + 1}`;
    const actions = renderRowActions({ row, rowActions, rowIndex, testID, interactionPolicy });
    const card = (
      <Card
        compact
        accessibilityLabel={onRowActivate ? `Activate row ${currentRowId}` : undefined}
        actions={onRowActivate ? undefined : actions}
        interactionPolicy={interactionPolicy}
        testID={testID ? `${testID}-card-${rowIndex}` : undefined}
        title={title}
        tone={active ? 'subtle' : undefined}
        onPress={onRowActivate ? () => onRowActivate({ rowId: currentRowId }) : undefined}
      >
        <View gap="s">
          {detailColumns.map((column) => (
            <View gap="xxs" key={column.id}>
              <Text emphasis="muted" variant="caption" weight="semiBold">
                {column.header}
              </Text>
              {column.renderCell || column.cell ? (
                renderCell(column, row, rowIndex)
              ) : (
                <Text variant="bodySmall">
                  {renderDefaultCell(resolveAccessorValue(row, column))}
                </Text>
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
      estimatedRowHeight={rowHeight}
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
  interactionPolicy,
  ...props
}: DataTableProps<TRow>) {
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

  const tableProps: DataTablePresentationProps<TRow> = {
    ...props,
    containerWidth,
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
