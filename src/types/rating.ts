import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export interface RatingProps extends ZoraBaseProps {
  value: number;
  color?: ZoraColorValue;
  max?: number;
  size?: ZoraControlSize;
}
