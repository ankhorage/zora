import React from 'react';

import type { SearchPresentation } from '../../../../types/search-input';

/***
 * Carries the focus and dismiss behavior of a host that temporarily expands a search field, such as
 * the compact AppBar search.
 */
export const SearchPresentationContext = React.createContext<null | SearchPresentation>(null);
