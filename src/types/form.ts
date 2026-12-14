import type React from 'react';

import type { FieldProps as SurfaceFieldProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel } from './button';
import type { TextInputProps } from './text-input';

export type ValidationRule =
  | { kind: 'email'; message?: string }
  | { kind: 'minLength'; value: number; message?: string }
  | { kind: 'pattern'; value: string; message?: string }
  | { kind: 'required'; message?: string };
export type FormFieldValue = string;
export type FormValues<TName extends string = string> = Record<TName, FormFieldValue>;
export type FormErrors<TName extends string = string> = Partial<Record<TName, React.ReactNode>>;
export type FormValidationErrors<TName extends string = string> = Partial<Record<TName, string>>;
export type FormFieldInputType = 'email' | 'number' | 'otp' | 'password' | 'tel' | 'text' | 'url';

export interface FormFieldConfig<TName extends string = string> {
  label: React.ReactNode;
  name: TName;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  description?: React.ReactNode;
  disabled?: boolean;
  helperText?: React.ReactNode;
  keyboardType?: TextInputProps['keyboardType'];
  maxLength?: TextInputProps['maxLength'];
  placeholder?: string;
  readOnly?: boolean;
  required?: boolean;
  rules?: readonly ValidationRule[];
  secureTextEntry?: boolean;
  testID?: string;
  textContentType?: TextInputProps['textContentType'];
  type?: FormFieldInputType;
}

export interface FormProps extends ZoraBaseProps {
  actions?: React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  submitLabel?: ZoraButtonLabel;
  onSubmit?: () => Promise<void> | void;
}

export interface FieldProps
  extends
    ZoraBaseProps,
    Pick<
      Omit<SurfaceFieldProps, 'mode' | 'themeId'>,
      'children' | 'disabled' | 'errorText' | 'invalid' | 'readOnly' | 'required'
    > {
  label: React.ReactNode;
  description?: React.ReactNode;
  helperText?: React.ReactNode;
}

export interface FormActionsProps extends ZoraBaseProps {
  children?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  submitLabel?: ZoraButtonLabel;
  onSubmit?: () => void;
}
export interface FormErrorProps extends ZoraBaseProps {
  error?: React.ReactNode;
}
export interface FormValidationResult<TName extends string = string> {
  errors: FormValidationErrors<TName>;
  valid: boolean;
}
export interface UseFormControllerOptions<TName extends string = string> {
  fields: readonly FormFieldConfig<TName>[];
  errors?: FormErrors<TName>;
  initialValues?: Partial<FormValues<TName>>;
  validateOnChange?: boolean;
  values?: FormValues<TName>;
  onChange?: (values: FormValues<TName>) => void;
  onSubmit?: (values: FormValues<TName>) => Promise<void> | void;
}
export interface UseFormControllerResult<TName extends string = string> {
  errors: FormErrors<TName>;
  values: FormValues<TName>;
  handleSubmit: () => Promise<void>;
  reset: () => void;
  setFieldValue: (name: TName, value: FormFieldValue) => void;
  setValues: (values: FormValues<TName>) => void;
  validate: () => FormValidationResult<TName>;
}
