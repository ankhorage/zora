import React from 'react';

/*** Marks content of a popover sheet: the shared host holds one sheet, so it cannot open another. */
export const PopoverSheetContext = React.createContext(false);
