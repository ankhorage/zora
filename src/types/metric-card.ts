import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraCardTone } from './card';
import type { ZoraColorValue } from './theme';

export interface MetricCardProps extends ZoraBaseProps {
  label: React.ReactNode;
  value: React.ReactNode;
  actions?: React.ReactNode;
  compact?: boolean;
  delta?: React.ReactNode;
  deltaColor?: ZoraColorValue;
  description?: React.ReactNode;
  icon?: ButtonIconSpec;
  tone?: ZoraCardTone;
  onPress?: () => void;
}
