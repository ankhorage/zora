import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';

export interface SearchInputProps extends ZoraBaseProps {
  clearable?: boolean;
  disabled?: boolean;
  placeholder?: string;
  readOnly?: boolean;
  size?: ZoraControlSize;
  value?: string;
  onClear?: () => void;
  onSubmit?: (value: string) => void;
  onValueChange?: (value: string) => void;
}

export interface SearchPresentation {
  autoFocus: boolean;
  onDismiss: () => void;
}
