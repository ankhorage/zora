import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel, ZoraButtonVariant } from './button';
import type { ZoraColorValue } from './theme';

export type HeroAlign = 'center' | 'start';
export type HeroLayout = 'mediaFirst' | 'split' | 'stack';
export type HeroTone = 'default' | 'outline' | 'subtle';

export interface HeroAction {
  label: ZoraButtonLabel;
  color?: ZoraColorValue;
  disabled?: boolean;
  variant?: ZoraButtonVariant;
  onPress: () => void;
}

export interface HeroProps extends ZoraBaseProps {
  title: React.ReactNode;
  align?: HeroAlign;
  compact?: boolean;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  footer?: React.ReactNode;
  layout?: HeroLayout;
  media?: React.ReactNode;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  tone?: HeroTone;
}
