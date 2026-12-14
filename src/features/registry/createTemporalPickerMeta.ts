import type { ZoraComponentMeta } from '../../types/authoring';

type TemporalPickerMetaInput = Readonly<{
  readonly description: string;
  readonly eventDescription: string;
  readonly eventType: string;
  readonly maximumLabel: string;
  readonly maximumProp: string;
  readonly minimumLabel: string;
  readonly minimumProp: string;
  readonly name: string;
  readonly pickerLabel: string;
  readonly placeholder: string;
  readonly step?: Readonly<{
    readonly default: number;
    readonly label: string;
    readonly prop: string;
  }>;
}>;

/*** Create the shared authoring contract for a local date or time picker. */
export function createTemporalPickerMeta(input: TemporalPickerMetaInput): ZoraComponentMeta {
  const sharedProps = {
    disabled: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    label: { category: 'Content', label: 'Label', type: 'string' },
    description: { category: 'Content', label: 'Description', type: 'string' },
    error: { category: 'Validation', label: 'Error', type: 'string' },
    placeholder: {
      category: 'Content',
      default: input.placeholder,
      label: 'Placeholder',
      type: 'string',
    },
    required: { category: 'Validation', default: false, label: 'Required', type: 'boolean' },
    value: {
      authoring: { authority: 'instance' as const },
      category: 'State',
      default: null,
      label: 'Value',
      type: 'string' as const,
    },
  } as const;
  return {
    allowedChildren: [],
    blueprint: {
      defaultProps: {
        disabled: false,
        placeholder: input.placeholder,
        required: false,
        ...(input.step === undefined ? {} : { [input.step.prop]: input.step.default }),
        value: null,
      },
      label: input.pickerLabel,
    },
    category: 'component',
    description: input.description,
    directManifestNode: true,
    events: {
      valueChange: {
        description: input.eventDescription,
        eventType: input.eventType,
        label: 'Value change',
        payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
      },
    },
    name: input.name,
    props: {
      value: sharedProps.value,
      label: sharedProps.label,
      description: sharedProps.description,
      error: sharedProps.error,
      placeholder: sharedProps.placeholder,
      [input.minimumProp]: {
        category: 'Validation',
        label: input.minimumLabel,
        type: 'string' as const,
      },
      [input.maximumProp]: {
        category: 'Validation',
        label: input.maximumLabel,
        type: 'string' as const,
      },
      ...(input.step === undefined
        ? {}
        : {
            [input.step.prop]: {
              category: 'Behavior',
              default: input.step.default,
              label: input.step.label,
              type: 'number' as const,
            },
          }),
      disabled: sharedProps.disabled,
      required: sharedProps.required,
    },
  };
}
