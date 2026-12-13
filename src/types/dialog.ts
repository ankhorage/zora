import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraContentWidth } from './layout';

export interface DialogProps extends ZoraBaseProps {
  visible: boolean;
  children?: React.ReactNode;
  closeOnBackdrop?: boolean;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  title?: React.ReactNode;
  width?: ZoraContentWidth;
  onDismiss?: () => void;
}
