import type { ImageSourcePropType } from 'react-native';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { AvatarShape, AvatarSize } from './avatar';
import type { ZoraBaseProps } from './base';
import type { ZoraColor } from './theme';

export interface AvatarGroupItem {
  color?: ZoraColor;
  iconFallback?: ButtonIconSpec;
  id?: string;
  initials?: string;
  label?: string;
  name?: string;
  source?: ImageSourcePropType;
}

export interface AvatarGroupProps extends ZoraBaseProps {
  items: readonly AvatarGroupItem[];
  max?: number;
  shape?: AvatarShape;
  size?: AvatarSize;
  overflowLabel?: (overflowCount: number) => string;
}
