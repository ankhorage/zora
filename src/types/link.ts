import type { Responsive } from '@ankhorage/surface';
import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { TextColor, TextVariant, TextWeight } from './text';

export type LinkTarget = '_blank' | '_parent' | '_self';

export interface LinkPressEvent {
  href: string;
  target?: LinkTarget;
  download: boolean;
}

export interface LinkProps extends ZoraBaseProps {
  children?: React.ReactNode;
  href: string;
  target?: LinkTarget;
  download?: boolean;
  disabled?: boolean;
  variant?: Responsive<TextVariant>;
  color?: Responsive<TextColor>;
  weight?: Responsive<TextWeight>;
  accessibilityLabel?: string;
  onPress?: (event: LinkPressEvent) => void;
}
