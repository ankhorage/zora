import type { SelectProps } from '../../../../types/select';
import { View } from '../../../layout/public';
import { SearchInput } from '../../search-input/public';

/*** Renders the optional controlled search input shared by Select presentations. */
export function SelectSearchInput<TValue extends string>({
  onSearchChange,
  props,
  searchValue,
}: SelectSearchInputProps<TValue>) {
  if (!props.searchable) return null;

  return (
    <View pb="xs">
      <SearchInput
        disabled={props.disabled}
        interactionPolicy={props.interactionPolicy}
        placeholder={props.searchPlaceholder ?? 'Search options'}
        readOnly={props.readOnly}
        size="m"
        testID={props.testID ? `${props.testID}-search` : undefined}
        value={searchValue}
        onValueChange={onSearchChange}
      />
    </View>
  );
}

interface SelectSearchInputProps<TValue extends string> {
  readonly props: SelectProps<TValue>;
  readonly searchValue: string;
  readonly onSearchChange: (value: string) => void;
}
