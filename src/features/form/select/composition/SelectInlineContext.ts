import React from 'react';

// Set by ZORA overlays. A nested Select must not replace the shared sheet or open behind its host.
export const SelectInlineContext = React.createContext(false);
