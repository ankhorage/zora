import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel } from './button';

export type DatePickerValue = null | string;

export interface DatePickerProps extends ZoraBaseProps {
  value: DatePickerValue;
  description?: React.ReactNode;
  disabled?: boolean;
  error?: React.ReactNode;
  label?: React.ReactNode;
  maxDate?: string;
  minDate?: string;
  placeholder?: ZoraButtonLabel;
  required?: boolean;
  testID?: string;
  formatDate?: (value: string) => ZoraButtonLabel;
  onValueChange?: (value: DatePickerValue) => void;
}
