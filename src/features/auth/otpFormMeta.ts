import type { ZoraComponentMeta } from '../../types/authoring';

export const otpFormMeta = {
  name: 'OtpForm',
  category: 'pattern',
  description: 'Collects and verifies a one-time passcode with an optional resend action.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'OTP form',
    defaultProps: {
      disabled: false,
      length: 6,
      loading: false,
      otpLabel: 'Code',
      resendDisabled: false,
      resendLabel: 'Resend code',
      resendLoading: false,
      submitLabel: 'Verify code',
    },
  },
  events: {
    submit: {
      label: 'Submit',
      eventType: 'otpForm.submit',
      payloadFields: [{ label: 'One-time passcode', path: 'otp', type: 'string' }],
    },
    resend: {
      label: 'Resend',
      eventType: 'otpForm.resend',
      payloadFields: [],
    },
  },
  props: {
    length: { category: 'Validation', default: 6, label: 'Code length', type: 'number' },
    otpLabel: { category: 'Content', label: 'Code label', type: 'string' },
    resendLabel: { category: 'Content', label: 'Resend label', type: 'string' },
    submitLabel: { category: 'Content', label: 'Submit label', type: 'string' },
    error: { category: 'State', label: 'Error', type: 'string' },
    resendDisabled: {
      category: 'State',
      default: false,
      label: 'Resend disabled',
      type: 'boolean',
    },
    resendLoading: {
      category: 'State',
      default: false,
      label: 'Resend loading',
      type: 'boolean',
    },
    loading: { category: 'State', default: false, label: 'Loading', type: 'boolean' },
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
