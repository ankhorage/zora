import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ButtonProps, ZoraButtonLabel } from './button';
import type { FormFieldConfig, FormValues } from './form';

export type AuthIdentifierKind = 'email' | 'phone' | 'username';

export type AuthScreenMode = 'signIn' | 'signUp';

export interface AuthScreenProps extends ZoraBaseProps {
  authMode: AuthScreenMode;
  description?: React.ReactNode;
  disabled?: boolean;
  error?: React.ReactNode;
  identifierLabel?: React.ReactNode;
  identifiers?: readonly AuthIdentifierKind[];
  info?: React.ReactNode;
  loading?: boolean;
  oauthProviders?: readonly OAuthProviderItem[];
  oauthSeparatorLabel?: React.ReactNode;
  signUpFields?: readonly SignUpFormField[];
  title?: React.ReactNode;
  onModeChange?: (mode: AuthScreenMode) => Promise<void> | void;
  onOAuthProviderPress?: (providerId: string) => Promise<void> | void;
  onSignInSubmit?: (values: SignInFormValues) => Promise<void> | void;
  onSignUpSubmit?: (values: SignUpFormValues) => Promise<void> | void;
}

export interface AuthFormBaseProps extends ZoraBaseProps {
  disabled?: boolean;
  error?: React.ReactNode;
  loading?: boolean;
  submitLabel?: ZoraButtonLabel;
}

export interface SignInFormValues {
  identifier: string;
  identifierKind: AuthIdentifierKind;
  secret: string;
}

export interface SignInFormProps extends AuthFormBaseProps {
  forgotPasswordLabel?: ZoraButtonLabel;
  identifierLabel?: React.ReactNode;
  identifiers?: readonly AuthIdentifierKind[];
  secretLabel?: React.ReactNode;
  signUpLabel?: ZoraButtonLabel;
  onForgotPassword?: () => Promise<void> | void;
  onSignUp?: () => Promise<void> | void;
  onSubmit?: (values: SignInFormValues) => Promise<void> | void;
}

export type SignUpFormValues = FormValues;
export type SignUpFormField = FormFieldConfig;

export interface SignUpFormProps extends AuthFormBaseProps {
  fields?: readonly SignUpFormField[];
  signInLabel?: ZoraButtonLabel;
  onSignIn?: () => Promise<void> | void;
  onSubmit?: (values: SignUpFormValues) => Promise<void> | void;
}

export interface ForgotPasswordFormValues {
  identifier: string;
  identifierKind: AuthIdentifierKind;
}

export interface ForgotPasswordFormProps extends AuthFormBaseProps {
  identifierLabel?: React.ReactNode;
  identifiers?: readonly AuthIdentifierKind[];
  signInLabel?: ZoraButtonLabel;
  onSignIn?: () => Promise<void> | void;
  onSubmit?: (values: ForgotPasswordFormValues) => Promise<void> | void;
}

export interface OtpFormValues {
  otp: string;
}

export interface OtpFormProps extends AuthFormBaseProps {
  length?: number;
  otpLabel?: React.ReactNode;
  resendDisabled?: boolean;
  resendLabel?: ZoraButtonLabel;
  resendLoading?: boolean;
  onResend?: () => Promise<void> | void;
  onSubmit?: (values: OtpFormValues) => Promise<void> | void;
}

export type OAuthProviderIconSpec = ButtonIconSpec;

export interface OAuthProviderItem {
  id: string;
  disabled?: boolean;
  icon?: OAuthProviderIconSpec;
  label?: ZoraButtonLabel;
  loading?: boolean;
}

export interface OAuthProviderButtonProps extends ZoraBaseProps {
  providerId: string;
  color?: ButtonProps['color'];
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: OAuthProviderIconSpec;
  label?: ZoraButtonLabel;
  loading?: boolean;
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  onPress?: (providerId: string) => Promise<void> | void;
}

export type OAuthProviderListLayout = 'inline' | 'stack';

export interface OAuthProviderListProps extends ZoraBaseProps {
  providers: readonly OAuthProviderItem[];
  color?: ButtonProps['color'];
  disabled?: boolean;
  fullWidth?: boolean;
  layout?: OAuthProviderListLayout;
  loading?: boolean;
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  onProviderPress?: (providerId: string) => Promise<void> | void;
}
