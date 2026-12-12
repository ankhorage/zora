import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel } from './button';

export type TimePickerValue = string | null;

export interface TimePickerProps extends ZoraBaseProps {
  value: TimePickerValue;
  onValueChange?: (value: TimePickerValue) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  placeholder?: ZoraButtonLabel;
  minTime?: string;
  maxTime?: string;
  stepMinutes?: number;
  disabled?: boolean;
  required?: boolean;
  formatTime?: (value: string) => ZoraButtonLabel;
  testID?: string;
}
