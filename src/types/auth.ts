import type { ButtonIconSpec } from '@ankhorage/surface';
import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ButtonProps, ZoraButtonLabel } from './button';
import type { FormFieldConfig, FormValues } from './form';

export type AuthIdentifierKind = 'email' | 'phone' | 'username';

export type AuthScreenMode = 'signIn' | 'signUp';

export interface AuthScreenProps extends ZoraBaseProps {
  authMode: AuthScreenMode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  info?: React.ReactNode;
  error?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  identifiers?: readonly AuthIdentifierKind[];
  identifierLabel?: React.ReactNode;
  signUpFields?: readonly SignUpFormField[];
  oauthProviders?: readonly OAuthProviderItem[];
  oauthSeparatorLabel?: React.ReactNode;
  onModeChange?: (mode: AuthScreenMode) => void | Promise<void>;
  onOAuthProviderPress?: (providerId: string) => void | Promise<void>;
  onSignInSubmit?: (values: SignInFormValues) => void | Promise<void>;
  onSignUpSubmit?: (values: SignUpFormValues) => void | Promise<void>;
}

export interface AuthFormBaseProps extends ZoraBaseProps {
  loading?: boolean;
  disabled?: boolean;
  error?: React.ReactNode;
  submitLabel?: ZoraButtonLabel;
}

export interface SignInFormValues {
  identifier: string;
  identifierKind: AuthIdentifierKind;
  secret: string;
}

export interface SignInFormProps extends AuthFormBaseProps {
  identifiers?: readonly AuthIdentifierKind[];
  identifierLabel?: React.ReactNode;
  secretLabel?: React.ReactNode;
  forgotPasswordLabel?: ZoraButtonLabel;
  signUpLabel?: ZoraButtonLabel;
  onSubmit?: (values: SignInFormValues) => void | Promise<void>;
  onForgotPassword?: () => void | Promise<void>;
  onSignUp?: () => void | Promise<void>;
}

export type SignUpFormValues = FormValues;
export type SignUpFormField = FormFieldConfig;

export interface SignUpFormProps extends AuthFormBaseProps {
  fields?: readonly SignUpFormField[];
  signInLabel?: ZoraButtonLabel;
  onSubmit?: (values: SignUpFormValues) => void | Promise<void>;
  onSignIn?: () => void | Promise<void>;
}

export interface ForgotPasswordFormValues {
  identifier: string;
  identifierKind: AuthIdentifierKind;
}

export interface ForgotPasswordFormProps extends AuthFormBaseProps {
  identifiers?: readonly AuthIdentifierKind[];
  identifierLabel?: React.ReactNode;
  signInLabel?: ZoraButtonLabel;
  onSubmit?: (values: ForgotPasswordFormValues) => void | Promise<void>;
  onSignIn?: () => void | Promise<void>;
}

export interface OtpFormValues {
  otp: string;
}

export interface OtpFormProps extends AuthFormBaseProps {
  length?: number;
  otpLabel?: React.ReactNode;
  resendLabel?: ZoraButtonLabel;
  resendDisabled?: boolean;
  resendLoading?: boolean;
  onSubmit?: (values: OtpFormValues) => void | Promise<void>;
  onResend?: () => void | Promise<void>;
}

export type OAuthProviderIconSpec = ButtonIconSpec;

export interface OAuthProviderItem {
  id: string;
  label?: ZoraButtonLabel;
  icon?: OAuthProviderIconSpec;
  disabled?: boolean;
  loading?: boolean;
}

export interface OAuthProviderButtonProps extends ZoraBaseProps {
  providerId: string;
  label?: ZoraButtonLabel;
  icon?: OAuthProviderIconSpec;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  color?: ButtonProps['color'];
  onPress?: (providerId: string) => void | Promise<void>;
}

export type OAuthProviderListLayout = 'stack' | 'inline';

export interface OAuthProviderListProps extends ZoraBaseProps {
  providers: readonly OAuthProviderItem[];
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  layout?: OAuthProviderListLayout;
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  color?: ButtonProps['color'];
  onProviderPress?: (providerId: string) => void | Promise<void>;
}
