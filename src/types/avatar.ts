import type { ImageSourcePropType } from 'react-native';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraColorValue } from './theme';

export type AvatarSize = 'l' | 'm' | 's' | 'xl' | 'xs';

export type AvatarShape = 'circle' | 'rounded';

export interface AvatarProps extends ZoraBaseProps {
  color?: ZoraColorValue;
  iconFallback?: ButtonIconSpec;
  initials?: string;
  label?: string;
  name?: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  source?: ImageSourcePropType;
}
