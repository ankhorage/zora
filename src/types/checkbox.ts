import type React from 'react';

import type { CheckboxProps as SurfaceCheckboxProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export interface CheckboxProps
  extends ZoraBaseProps, Omit<SurfaceCheckboxProps, 'mode' | 'themeId'> {}

export interface CheckboxGroupOption<TValue extends string> {
  label: React.ReactNode;
  value: TValue;
  description?: React.ReactNode;
  disabled?: boolean;
  testID?: string;
}

export interface CheckboxGroupProps<TValue extends string>
  extends
    ZoraBaseProps,
    Pick<
      Omit<SurfaceCheckboxProps, 'mode' | 'themeId'>,
      'color' | 'disabled' | 'invalid' | 'readOnly' | 'size'
    > {
  options: readonly CheckboxGroupOption<TValue>[];
  value: readonly TValue[];
  gap?: 'l' | 'm' | 's' | 'xs';
  orientation?: 'horizontal' | 'vertical';
  onValueChange: (value: TValue[]) => void;
}
