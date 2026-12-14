import type React from 'react';

import type { Responsive } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { TextColor, TextVariant, TextWeight } from './text';

export type LinkTarget = '_blank' | '_parent' | '_self';

export interface LinkPressEvent {
  download: boolean;
  href: string;
  target?: LinkTarget;
}

export interface LinkProps extends ZoraBaseProps {
  href: string;
  accessibilityLabel?: string;
  children?: React.ReactNode;
  color?: Responsive<TextColor>;
  disabled?: boolean;
  download?: boolean;
  target?: LinkTarget;
  variant?: Responsive<TextVariant>;
  weight?: Responsive<TextWeight>;
  onPress?: (event: LinkPressEvent) => void;
}
