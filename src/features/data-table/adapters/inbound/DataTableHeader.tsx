import React from 'react';
import { View as NativeView, type ViewStyle } from 'react-native';

import type { InteractionPolicy } from '@ankhorage/surface';

import type {
  DataTableColumn,
  DataTableProps,
  DataTableSortDirection,
} from '../../../../types/data-table';
import type { DataTableFiltering } from '../../../../types/data-table-filtering';
import { Button } from '../../../button/public';
import { Checkbox } from '../../../form/checkbox/public';
import { View } from '../../../layout/public';
import { Text } from '../../../typography/public';
import type { DataTableLayout } from '../../application/resolveDataTableLayout';
import { DATA_TABLE_ACTIONS_WIDTH } from '../../constants/layout';
import { resolveDataTableCellStyle } from '../../utils/resolveDataTableCellStyle';
import { resolveDataTableRowPadding } from '../../utils/resolveDataTableRowPadding';
import { resolveDataTableSelectionColumnStyle } from '../../utils/resolveDataTableSelectionColumnStyle';
import { resolveDataTableTextAlign } from '../../utils/resolveDataTableTextAlign';

import { renderDataTableColumnFilter } from './renderDataTableColumnFilter';

/*** Renders the column headers with their sort, filter and select-all controls. */
export function DataTableHeader<TRow extends object>({
  columns,
  sort,
  onSortChange,
  density,
  interactionPolicy,
  selection,
  hasRowActions,
  layout,
  filtering,
}: Pick<DataTableProps<TRow>, 'columns' | 'density' | 'onSortChange' | 'sort'> & {
  filtering: DataTableFiltering<TRow>;
  hasRowActions: boolean;
  layout: DataTableLayout;
  interactionPolicy?: InteractionPolicy;
  selection?: {
    allVisibleSelected: boolean;
    disabled: boolean;
    onAllVisibleSelectedChange: (selected: boolean) => void;
  };
}) {
  const padding = resolveDataTableRowPadding(density ?? 'comfortable');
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
          <View px={padding.px} py={padding.py} style={resolveDataTableSelectionColumnStyle()}>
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
            <DataTableHeaderCell
              column={column}
              filtering={filtering}
              key={column.id}
              padding={padding}
              style={resolveDataTableCellStyle(column, layout)}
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
                  align={resolveDataTableTextAlign(column.align)}
                  emphasis="muted"
                  variant="caption"
                  weight="semiBold"
                >
                  {column.header}
                </Text>
              )}
            </DataTableHeaderCell>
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

/*** Lays out one header cell and reveals its filter trigger while the pointer is over it. */
function DataTableHeaderCell<TRow extends object>({
  children,
  column,
  filtering,
  padding,
  style,
}: {
  children: React.ReactNode;
  column: DataTableColumn<TRow>;
  filtering: DataTableFiltering<TRow>;
  padding: ReturnType<typeof resolveDataTableRowPadding>;
  style: ViewStyle;
}) {
  const [hovered, setHovered] = React.useState(false);
  const filter = renderDataTableColumnFilter(column, filtering, hovered);

  return (
    <View px={padding.px} py={padding.py} style={style}>
      {filter ? (
        <NativeView
          style={{ alignItems: 'center', flexDirection: 'row', maxWidth: '100%' }}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <NativeView style={{ flexShrink: 1 }}>{children}</NativeView>
          {filter}
        </NativeView>
      ) : (
        children
      )}
    </View>
  );
}

/*** Toggles the requested sort direction of a column. */
function resolveNextSortDirection(
  current: DataTableSortDirection | undefined,
): DataTableSortDirection {
  return current === 'asc' ? 'desc' : 'asc';
}
