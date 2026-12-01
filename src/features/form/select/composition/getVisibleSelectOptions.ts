import type { SelectOption } from '../../../../types/select';

/*** Preserves option identity while limiting a searchable Select to labels matching its query. */
export function getVisibleSelectOptions<TValue extends string>(
  options: readonly SelectOption<TValue>[],
  searchable: boolean | undefined,
  searchValue: string,
): readonly SelectOption<TValue>[] {
  const query = searchValue.trim().toLocaleLowerCase();
  if (!searchable || query.length === 0) return options;

  return options.filter((option) => option.label.toLocaleLowerCase().includes(query));
}
