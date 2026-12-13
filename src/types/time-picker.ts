import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel } from './button';

export type TimePickerValue = null | string;

export interface TimePickerProps extends ZoraBaseProps {
  value: TimePickerValue;
  description?: React.ReactNode;
  disabled?: boolean;
  error?: React.ReactNode;
  label?: React.ReactNode;
  maxTime?: string;
  minTime?: string;
  placeholder?: ZoraButtonLabel;
  required?: boolean;
  stepMinutes?: number;
  testID?: string;
  formatTime?: (value: string) => ZoraButtonLabel;
  onValueChange?: (value: TimePickerValue) => void;
}
