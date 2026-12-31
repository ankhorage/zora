import type React from 'react';

import type { ViewProps } from '../../../types/layout';
import { SelectInlineContext } from '../../form/select/composition/SelectInlineContext';
import { View } from '../../layout/public';

/***
 * Frames the single responsive content subtree identically in the sheet and the anchored popover.
 * Both hosts render outside the trigger's tree, so the trigger's theme scope is passed in.
 */
export function PopoverContent({ children, mode, safeArea, testID, themeId }: PopoverContentProps) {
  return (
    <View gap="s" mode={mode} p="m" safeArea={safeArea} testID={testID} themeId={themeId}>
      <SelectInlineContext value>{children}</SelectInlineContext>
    </View>
  );
}

interface PopoverContentProps extends Pick<ViewProps, 'mode' | 'themeId'> {
  readonly children: React.ReactNode;
  readonly safeArea?: ViewProps['safeArea'];
  readonly testID?: string;
}
