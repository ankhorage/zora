import type React from 'react';

import type { Responsive } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { TextColor, TextVariant, TextWeight } from './text';

export type LinkTarget = '_blank' | '_parent' | '_self';

export interface LinkPressEvent {
  download: boolean;
  href: string;
  downloadFilename?: string;
  target?: LinkTarget;
}

export interface LinkProps extends ZoraBaseProps {
  href: string;
  accessibilityLabel?: string;
  children?: React.ReactNode;
  color?: TextColor;
  disabled?: boolean;
  download?: boolean;
  downloadFilename?: string;
  /** Non-interactive visual content before the label, inside the same link. */
  leading?: React.ReactNode;
  target?: LinkTarget;
  /** Non-interactive visual content after the label, inside the same link. */
  trailing?: React.ReactNode;
  variant?: Responsive<TextVariant>;
  weight?: Responsive<TextWeight>;
  onPress?: (event: LinkPressEvent) => void;
}
