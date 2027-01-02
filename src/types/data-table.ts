import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBadgeVariant } from './badge';
import type { ZoraBaseProps } from './base';
import type { ZoraButtonVariant } from './button';
import type { PopoverMenuActionIntent } from './popover-menu';
import type { TextVariant } from './text';
import type { ZoraColorValue } from './theme';

export type DataTableColumnAlign = 'center' | 'end' | 'start';
export type DataTableDensity = 'comfortable' | 'compact';
export type DataTableSortDirection = 'asc' | 'desc';

/** A portable reference to a string-valued row field used by a manifest cell. */
export type DataTableRowField<TRow extends object> = Extract<keyof TRow, string>;

/**
 * Closed display labels keyed by the exact string form of a raw row value. Values without an own key
 * keep their default presentation; the row itself is never changed.
 */
export type DataTableValueLabels = Readonly<Record<string, string>>;

/** Closed semantic colors keyed by the exact string form of a raw row value. */
export type DataTableValueColors = Readonly<Record<string, ZoraColorValue>>;

/** Closed named icons keyed by the exact string form of a raw row value. */
export type DataTableValueIcons = Readonly<
  Record<string, Exclude<ButtonIconSpec, { readonly source: unknown }>>
>;

/** Serializable rich presentations for a DataTable column. */
export type DataTableCellSpec<TRow extends object> =
  | {
      /** Icon shown per value of the `value` field; an unmapped value renders as text. */
      readonly icons: DataTableValueIcons;
      readonly kind: 'icon';
      readonly value: DataTableRowField<TRow>;
      /** Accessible icon names; the raw value names an icon without one. */
      readonly labels?: DataTableValueLabels;
    }
  | {
      readonly actionId: string;
      readonly kind: 'action';
      readonly label: DataTableRowField<TRow>;
      readonly color?: ZoraColorValue;
      readonly variant?: ZoraButtonVariant;
    }
  | {
      readonly children: readonly DataTableCellSpec<TRow>[];
      readonly direction: 'column' | 'row';
      readonly kind: 'stack';
      readonly align?: 'baseline' | 'center' | 'flex-end' | 'flex-start' | 'stretch';
      readonly gap?: 'l' | 'm' | 's' | 'xs' | 'xxs';
    }
  | {
      readonly href: DataTableRowField<TRow>;
      readonly kind: 'link';
      readonly label?: DataTableRowField<TRow>;
      readonly variant?: TextVariant;
    }
  | {
      readonly kind: 'badge';
      readonly label: DataTableRowField<TRow>;
      readonly color?: DataTableRowField<TRow>;
      /**
       * Colors keyed by the value of the `color` field, or of the `label` field when `color` is
       * omitted. A value without its own key is read as a color itself.
       */
      readonly colors?: DataTableValueColors;
      readonly labels?: DataTableValueLabels;
      readonly variant?: ZoraBadgeVariant;
    }
  | {
      readonly kind: 'dateTime';
      /** Field holding an ISO 8601 string with `Z` or a UTC offset, epoch milliseconds, or a `Date`. */
      readonly value: DataTableRowField<TRow>;
      /** Defaults to `medium`. */
      readonly dateStyle?: Intl.DateTimeFormatOptions['dateStyle'];
      /** BCP 47 locale; the device locale applies when omitted. */
      readonly locale?: string;
      /** Defaults to `short`. */
      readonly timeStyle?: Intl.DateTimeFormatOptions['timeStyle'];
      readonly variant?: TextVariant;
      readonly weight?: 'bold' | 'medium' | 'regular' | 'semiBold';
    }
  | {
      readonly kind: 'image';
      readonly source: DataTableRowField<TRow>;
      readonly alt?: DataTableRowField<TRow>;
    }
  | {
      readonly kind: 'text';
      readonly value: DataTableRowField<TRow>;
      readonly labels?: DataTableValueLabels;
      readonly variant?: TextVariant;
      readonly weight?: 'bold' | 'medium' | 'regular' | 'semiBold';
    };

export interface DataTableSortState {
  columnId: string;
  direction: DataTableSortDirection;
}

/** One selectable value of a column filter, matched against the exact string form of a row value. */
export interface DataTableFilterOption {
  readonly value: string;
  readonly label?: string;
}

/** Selected filter values keyed by column id; a column without an entry is not filtered. */
export type DataTableFilterState = Readonly<Record<string, readonly string[]>>;

export interface DataTableFilterChangeEvent {
  readonly columnId: string;
  /** The complete filter state after the change. */
  readonly filters: DataTableFilterState;
  /** Values now selected for the changed column; empty after a reset. */
  readonly values: readonly string[];
}

export interface DataTableCellContext<TRow extends object> {
  column: DataTableColumn<TRow>;
  row: TRow;
  rowIndex: number;
  value: unknown;
}

export interface DataTableColumn<TRow extends object> {
  header: React.ReactNode;
  id: string;
  accessor?: keyof TRow;
  align?: DataTableColumnAlign;
  /** Portable manifest presentation. Takes precedence over the default accessor rendering. */
  cell?: DataTableCellSpec<TRow>;
  /** Adds a multi-selection value filter to the column header; requires `accessor`. */
  filterable?: boolean;
  /** Supplies the filter choices; they are derived from the row values when omitted. */
  filterOptions?: readonly DataTableFilterOption[];
  minWidth?: number;
  sortable?: boolean;
  width?: number;
  renderCell?: (context: DataTableCellContext<TRow>) => React.ReactNode;
}

export interface DataTableSelectionChangeEvent {
  readonly selectedRowIds: readonly string[];
}

export interface DataTableRowActivateEvent {
  readonly rowId: string;
}

export interface DataTableActionEvent {
  readonly actionId: string;
  readonly rowId: string;
}

export interface DataTableRowAction<TRow extends object> {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  intent?: PopoverMenuActionIntent;
  onPress?: (row: TRow) => void;
}

export interface DataTableProps<TRow extends object> extends ZoraBaseProps {
  columns: readonly DataTableColumn<TRow>[];
  rows: readonly TRow[];
  /** Controlled stable row identity whose activation state is visibly presented. */
  activeRowId?: string;
  density?: DataTableDensity;
  emptyDescription?: React.ReactNode;
  emptyTitle?: React.ReactNode;
  /** Controlled column filters; the table keeps them itself when omitted. */
  filters?: DataTableFilterState;
  loading?: boolean;
  loadingRows?: number;
  rowKey?: keyof TRow;
  /** Controlled identifiers for rows selected with the optional checkbox column. */
  selectedRowIds?: readonly string[];
  sort?: DataTableSortState;
  testID?: string;
  /** IANA time zone applied to every `dateTime` cell; the device zone applies when omitted. */
  timeZone?: string;
  /** Emits the stable row and action identities from a portable action cell. */
  onAction?: (event: DataTableActionEvent) => void;
  /** Emits every column filter change together with the complete next filter state. */
  onFilterChange?: (event: DataTableFilterChangeEvent) => void;
  /** Emits a row activation independently of checkbox selection. */
  onRowActivate?: (event: DataTableRowActivateEvent) => void;
  /** Receives the next controlled selection after a row or visible-row toggle. */
  onSelectedRowIdsChange?: (selectedRowIds: readonly string[]) => void;
  /** Emits the serializable controlled selection payload used by AppManifest events. */
  onSelectionChange?: (event: DataTableSelectionChangeEvent) => void;
  onSortChange?: (sort: DataTableSortState) => void;
  rowActions?: (row: TRow, index: number) => readonly DataTableRowAction<TRow>[];
  rowId?: (row: TRow, index: number) => string;
}
