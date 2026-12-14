import { filterByTextFields } from '@ankhorage/utility/search';

import type { SelectOption } from '../../../../types/select';

/*** Preserves option identity while limiting a searchable Select to labels matching its query. */
export function getVisibleSelectOptions<TValue extends string>(
  options: readonly SelectOption<TValue>[],
  searchable: boolean | undefined,
  searchValue: string,
): readonly SelectOption<TValue>[] {
  if (!searchable) return options;
  return filterByTextFields(options, searchValue, (option) => [option.label]);
}
