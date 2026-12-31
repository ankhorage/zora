import React from 'react';

import type { ZoraBaseProps } from '../../../../types/base';
import type { FormFieldConfig, FormFieldValue } from '../../../../types/form';
import { Field, hasRequiredRule } from '../../../form/public';
import { TextInput } from '../../../form/text-input/public';

import { OtpCodeInput } from './OtpCodeInput';

interface AuthFormFieldProps<TName extends string> {
  field: FormFieldConfig<TName>;
  value: FormFieldValue;
  disabled?: boolean;
  error?: React.ReactNode;
  interactionPolicy?: ZoraBaseProps['interactionPolicy'];
  loading?: boolean;
  onChange: (name: TName, value: FormFieldValue) => void;
}

/*** Adapts an auth field configuration to the public compositional form primitives. */
export function AuthFormField<TName extends string>({
  field,
  value,
  onChange,
  error,
  disabled = false,
  loading = false,
  interactionPolicy,
}: AuthFormFieldProps<TName>) {
  const fieldDisabled = disabled || loading || field.disabled;
  const inputProps = {
    accessibilityLabel: typeof field.label === 'string' ? field.label : undefined,
    autoCapitalize:
      field.autoCapitalize ??
      (['email', 'password', 'url'].includes(field.type ?? 'text') ? 'none' : undefined),
    autoComplete: field.autoComplete,
    disabled: fieldDisabled,
    interactionPolicy,
    invalid: Boolean(error),
    keyboardType: resolveKeyboardType(field),
    maxLength: field.maxLength,
    placeholder: field.placeholder,
    readOnly: field.readOnly,
    secureTextEntry: field.secureTextEntry ?? field.type === 'password',
    textContentType: resolveTextContentType(field),
    value,
    onChangeText: (nextValue: string) => onChange(field.name, nextValue),
  };
  return (
    <Field
      description={field.description}
      disabled={fieldDisabled}
      errorText={error}
      helperText={field.helperText}
      invalid={Boolean(error)}
      label={field.label}
      readOnly={field.readOnly}
      required={field.required ?? hasRequiredRule(field.rules)}
      testID={field.testID}
    >
      {field.type === 'otp' && field.maxLength !== undefined ? (
        <OtpCodeInput {...inputProps} length={field.maxLength} />
      ) : (
        <TextInput {...inputProps} />
      )}
    </Field>
  );
}

/*** Resolves the native keyboard for an auth field configuration. */
function resolveKeyboardType(field: FormFieldConfig) {
  if (field.keyboardType) return field.keyboardType;
  if (field.type === 'email') return 'email-address';
  if (field.type === 'number' || field.type === 'otp') return 'number-pad';
  if (field.type === 'tel') return 'phone-pad';
  if (field.type === 'url') return 'url';
  return undefined;
}

/*** Resolves platform text-content hints for an auth field configuration. */
function resolveTextContentType(field: FormFieldConfig) {
  if (field.textContentType) return field.textContentType;
  if (field.type === 'email') return 'emailAddress';
  if (field.type === 'password') return 'password';
  if (field.type === 'otp') return 'oneTimeCode';
  return undefined;
}
