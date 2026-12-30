import React from 'react';

import type { SearchInputProps } from '../../../../../types/search-input';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { TextInput } from '../../../text-input/public';
import { SearchPresentationContext } from '../../composition/SearchPresentationContext';

/*** Renders a search-focused text input with clear and submit behavior. */
export const SearchInput = withZoraThemeScope(SearchInputInner);

/*** Connects search semantics and the hosting presentation to the shared ZORA TextInput. */
function SearchInputInner({
  themeId: _themeId,
  mode: _mode,
  testID,
  value = '',
  onValueChange,
  placeholder = 'Search',
  onSubmit,
  onClear,
  clearable = true,
  size = 'l',
  disabled,
  readOnly,
  interactionPolicy,
}: SearchInputProps) {
  const presentation = React.useContext(SearchPresentationContext);
  const passive = interactionPolicy === 'passive';

  return (
    <TextInput
      accessibilityLabel={placeholder}
      autoFocus={presentation?.autoFocus}
      clearable={clearable}
      clearLabel="Clear search"
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      leadingIcon={{ name: 'search-outline' }}
      placeholder={placeholder}
      readOnly={readOnly}
      returnKeyType="search"
      size={size}
      testID={testID}
      value={value}
      onChangeText={onValueChange}
      onClear={onClear}
      onKeyPress={(event) => {
        if (event.nativeEvent.key === 'Escape') presentation?.onDismiss();
      }}
      onSubmitEditing={onSubmit ? (passive ? undefined : () => onSubmit(value)) : undefined}
    />
  );
}
