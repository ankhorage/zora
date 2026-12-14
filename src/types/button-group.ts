import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ViewProps } from './layout';

export type ButtonGroupAlign = 'between' | 'center' | 'end' | 'start' | 'stretch';
export type ButtonGroupOrientation = 'horizontal' | 'responsive' | 'vertical';

export interface ButtonGroupProps extends ZoraBaseProps {
  align?: ButtonGroupAlign;
  children?: React.ReactNode;
  gap?: ViewProps['gap'];
  orientation?: ButtonGroupOrientation;
  reverse?: boolean;
}
