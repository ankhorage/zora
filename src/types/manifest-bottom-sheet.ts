import type React from 'react';

import type { ZoraBaseProps } from './base';

export interface BottomSheetProps extends ZoraBaseProps {
  children?: React.ReactNode;
  dismissOnBackdropPress?: boolean;
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
  initialIndex?: number;
  keyboardBehavior?: 'extend' | 'fillParent' | 'interactive';
  keyboardBlurBehavior?: 'none' | 'restore';
  open?: boolean;
  snapPoints?: readonly (number | string)[];
  onDismiss?: () => void;
  onIndexChange?: (event: { index: number }) => void;
}
