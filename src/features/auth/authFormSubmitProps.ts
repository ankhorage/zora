/** Prop declarations shared by auth forms that submit and link back to sign-in. */
export const AUTH_FORM_SUBMIT_PROPS = {
  signInLabel: { type: 'string', category: 'Content', label: 'Sign-in label' },
  submitLabel: { type: 'string', category: 'Content', label: 'Submit label' },
  error: { type: 'string', category: 'State', label: 'Error' },
  loading: { type: 'boolean', category: 'State', label: 'Loading', default: false },
  disabled: { type: 'boolean', category: 'State', label: 'Disabled', default: false },
} as const;
