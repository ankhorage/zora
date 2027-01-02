import type { InteractionPolicy } from '@ankhorage/surface';

import type { DataTableFilterState } from './data-table';

/*** Filter state and change handling shared by the DataTable header and compact filter bar. */
export interface DataTableFiltering<TRow extends object> {
  readonly filters: DataTableFilterState;
  readonly rows: readonly TRow[];
  readonly interactionPolicy?: InteractionPolicy;
  readonly testID?: string;
  readonly onChange: (columnId: string, values: readonly string[]) => void;
}
