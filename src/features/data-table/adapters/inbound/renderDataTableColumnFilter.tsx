import React from 'react';

import type { DataTableColumn } from '../../../../types/data-table';
import type { DataTableFiltering } from '../../../../types/data-table-filtering';
import { resolveDataTableFilterOptions } from '../../application/resolveDataTableFilterOptions';

import { DataTableColumnFilter } from './DataTableColumnFilter';

/*** Builds the filter trigger of a filterable column, or nothing for any other column. */
export function renderDataTableColumnFilter<TRow extends object>(
  column: DataTableColumn<TRow>,
  filtering: DataTableFiltering<TRow>,
  hovered: boolean,
): React.ReactNode {
  if (!column.filterable || column.accessor === undefined) return null;

  return (
    <DataTableColumnFilter
      hovered={hovered}
      interactionPolicy={filtering.interactionPolicy}
      label={resolveColumnLabel(column)}
      options={resolveDataTableFilterOptions(column, filtering.rows)}
      selected={
        Object.entries(filtering.filters).find(([columnId]) => columnId === column.id)?.[1] ?? []
      }
      testID={filtering.testID ? `${filtering.testID}-filter-${column.id}` : undefined}
      onChange={(values) => filtering.onChange(column.id, values)}
    />
  );
}

/*** Names a column for assistive technology when its header is not plain text. */
function resolveColumnLabel<TRow extends object>(column: DataTableColumn<TRow>): string {
  return typeof column.header === 'string' || typeof column.header === 'number'
    ? String(column.header)
    : column.id;
}
