import React from 'react';

import type { SignUpFormProps } from '../../../../types/auth';
import type { FormFieldConfig, FormValues } from '../../../../types/form';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { AuthForm } from './AuthForm';
import { AuthFormSignInAction } from './AuthFormSignInAction';

const defaultSignUpFields = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoCapitalize: 'none',
    rules: [{ kind: 'required' }, { kind: 'email' }],
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    rules: [{ kind: 'required' }, { kind: 'minLength', value: 8 }],
  },
] as const satisfies readonly FormFieldConfig[];

function createValues(fields: readonly FormFieldConfig[]): FormValues {
  const values = fields.reduce<Record<string, string>>((nextValues, field) => {
    nextValues[field.name] = '';
    return nextValues;
  }, {});

  return values;
}

function SignUpFormInner({
  themeId: _themeId,
  interactionPolicy,
  mode: _mode,
  fields = defaultSignUpFields,
  signInLabel = 'Sign in',
  loading = false,
  disabled = false,
  error,
  submitLabel = 'Sign up',
  onSubmit,
  onSignIn,
  testID,
}: SignUpFormProps) {
  const [values, setValues] = React.useState<FormValues>(() => createValues(fields));

  return (
    <AuthForm
      actions={
        onSignIn ? (
          <AuthFormSignInAction
            disabled={disabled}
            interactionPolicy={interactionPolicy}
            label={signInLabel}
            loading={loading}
            onSignIn={onSignIn}
          />
        ) : undefined
      }
      disabled={disabled}
      error={error}
      fields={fields}
      interactionPolicy={interactionPolicy}
      loading={loading}
      submitLabel={submitLabel}
      testID={testID}
      values={values}
      onChange={setValues}
      onSubmit={onSubmit}
    />
  );
}

/***
 * Sign-up form pattern with structured fields and validation.
 *
 
 */
export const SignUpForm = withZoraThemeScope(SignUpFormInner);
