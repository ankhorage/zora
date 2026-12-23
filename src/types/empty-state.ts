import type React from 'react';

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
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  footer?: React.ReactNode;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
}
