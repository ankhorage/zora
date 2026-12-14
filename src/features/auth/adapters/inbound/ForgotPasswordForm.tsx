import React from 'react';

import type { ForgotPasswordFormProps } from '../../../../types/auth';
import type { FormFieldConfig, FormValues } from '../../../../types/form';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import {
  defaultIdentifiers,
  normalizeIdentifierKind,
  resolveIdentifierLabel,
  resolveIdentifierRules,
  resolveIdentifierType,
} from '../../utils/authForm';

import { AuthForm } from './AuthForm';
import { AuthFormSignInAction } from './AuthFormSignInAction';

type ForgotPasswordFieldName = 'identifier';

function ForgotPasswordFormInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  identifiers = defaultIdentifiers,
  identifierLabel,
  signInLabel = 'Sign in',
  loading = false,
  disabled = false,
  error,
  submitLabel = 'Send code',
  onSubmit,
  onSignIn,
  testID,
}: ForgotPasswordFormProps) {
  const [values, setValues] = React.useState<FormValues<ForgotPasswordFieldName>>({
    identifier: '',
  });
  const fields = React.useMemo<readonly FormFieldConfig<ForgotPasswordFieldName>[]>(
    () => [
      {
        name: 'identifier',
        label: identifierLabel ?? resolveIdentifierLabel(identifiers),
        type: resolveIdentifierType(identifiers),
        autoCapitalize: 'none',
        rules: resolveIdentifierRules(identifiers),
      },
    ],
    [identifierLabel, identifiers],
  );

  const handleSubmit = React.useCallback(
    (formValues: FormValues<ForgotPasswordFieldName>) =>
      onSubmit?.({
        identifier: formValues.identifier.trim(),
        identifierKind: normalizeIdentifierKind(formValues.identifier, identifiers),
      }),
    [identifiers, onSubmit],
  );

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
      onSubmit={handleSubmit}
    />
  );
}

/***
 * Password reset form pattern with validation and submit actions.
 *
 
 */
export const ForgotPasswordForm = withZoraThemeScope(ForgotPasswordFormInner);
