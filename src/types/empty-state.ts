import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel, ZoraButtonVariant } from './button';
import type { ZoraColorValue } from './theme';

export interface EmptyStateAction {
  label: ZoraButtonLabel;
  color?: ZoraColorValue;
  variant?: ZoraButtonVariant;
  onPress: () => void;
}

export interface EmptyStateProps extends ZoraBaseProps {
  title: React.ReactNode;
  /** Horizontal alignment of the content. */
  align?: 'center' | 'start';
  /** Status color of the icon and, inline, of the title. */
  color?: ZoraColorValue;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  footer?: React.ReactNode;
  /** Icon or image asset shown above the copy. */
  icon?: ButtonIconSpec;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
  /** `surface` renders on a subtle card; `inline` renders the content without a surface. */
  variant?: 'inline' | 'surface';
}
