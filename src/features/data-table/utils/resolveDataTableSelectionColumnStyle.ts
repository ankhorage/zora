import type { ViewStyle } from 'react-native';

import { DATA_TABLE_SELECTION_WIDTH } from '../constants/layout';

/*** Resolves the compact, fixed width reserved for the optional selection control. */
export function resolveDataTableSelectionColumnStyle(): ViewStyle {
  return { alignItems: 'center', flexShrink: 0, width: DATA_TABLE_SELECTION_WIDTH };
}
