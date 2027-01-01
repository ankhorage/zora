import type { UseSelectionResult } from '../../../types/selection';

/*** Select one id, still reporting a repeated choice that the provider treats as unchanged. */
export function selectOrReselect(
  selection: Pick<UseSelectionResult, 'isSelected' | 'select'>,
  id: string,
  onReselect: () => void,
): void {
  if (selection.isSelected(id)) onReselect();
  else selection.select(id);
}
