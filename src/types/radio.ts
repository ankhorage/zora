import type React from 'react';

import type { RadioButtonProps as SurfaceRadioProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { IconProps } from './icon';

export interface RadioButtonProps
  extends ZoraBaseProps, Omit<SurfaceRadioProps, 'mode' | 'themeId'> {}

export interface RadioGroupOption<TValue extends string> {
  label: React.ReactNode;
  value: TValue;
  description?: React.ReactNode;
  disabled?: boolean;
  /** SVG media is resolved by the consuming runtime before rendering. */
  iconSource?: Extract<IconProps, { source: unknown }>['source'];
  testID?: string;
}

export interface RadioGroupProps<TValue extends string>
  extends
    ZoraBaseProps,
    Pick<
      Omit<SurfaceRadioProps, 'mode' | 'themeId'>,
      'color' | 'disabled' | 'invalid' | 'readOnly' | 'size'
    > {
  options: readonly RadioGroupOption<TValue>[];
  /** Equal-width card columns; omitted columns follow orientation. */
  columns?: 1 | 2 | 3 | 4;
  /** Arrangement inside a selection card, independent of the group direction. */
  contentOrientation?: 'horizontal' | 'vertical';
  defaultValue?: TValue;
  gap?: 'l' | 'm' | 's' | 'xs';
  orientation?: 'horizontal' | 'vertical';
  presentation?: 'card' | 'inline';
  value?: TValue;
  onValueChange?: (value: TValue) => void;
}
