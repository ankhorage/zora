import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export interface PaletteItemProps extends ZoraBaseProps {
  title: React.ReactNode;
  badge?: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  selected?: boolean;
  onPress?: () => void;
}
