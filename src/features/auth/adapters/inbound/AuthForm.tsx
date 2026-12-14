import React from 'react';

import type { ZoraBaseProps } from '../../../../types/base';
import type { ZoraButtonLabel } from '../../../../types/button';
import type { FormErrors, FormFieldConfig, FormValues } from '../../../../types/form';
import { FormActions, FormError, useFormController } from '../../../form/public';
import { View } from '../../../layout/public';

import { AuthFormField } from './AuthFormField';

interface AuthFormProps<TName extends string> {
  fields: readonly FormFieldConfig<TName>[];
  values: FormValues<TName>;
  actions?: React.ReactNode;
  disabled?: boolean;
  error?: React.ReactNode;
  errors?: FormErrors<TName>;
  interactionPolicy?: ZoraBaseProps['interactionPolicy'];
  loading?: boolean;
  submitLabel?: ZoraButtonLabel;
  testID?: string;
  onChange: (values: FormValues<TName>) => void;
  onSubmit?: (values: FormValues<TName>) => Promise<void> | void;
}

/*** Keeps config-driven field orchestration private to the auth patterns that own it. */
export function AuthForm<TName extends string>({
  fields,
  values,
  onChange,
  onSubmit,
  errors,
  error,
  loading = false,
  disabled = false,
  submitLabel = 'Submit',
  actions,
  testID,
  interactionPolicy,
}: AuthFormProps<TName>) {
  const controller = useFormController({ fields, values, errors, onChange, onSubmit });
  return (
    <View gap="m" testID={testID}>
      <FormError error={error} />
      {fields.map((field) => (
        <AuthFormField
          disabled={disabled}
          error={controller.errors[field.name]}
          field={field}
          interactionPolicy={interactionPolicy}
          key={field.name}
          loading={loading}
          value={values[field.name]}
          onChange={controller.setFieldValue}
        />
      ))}
      <FormActions
        disabled={disabled}
        interactionPolicy={interactionPolicy}
        loading={loading}
        submitLabel={submitLabel}
        onSubmit={() => {
          if (interactionPolicy !== 'passive') void controller.handleSubmit();
        }}
      >
        {actions}
      </FormActions>
    </View>
  );
}
