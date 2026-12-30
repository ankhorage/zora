import type { UiComponentBindingMeta } from '@ankhorage/contracts';

import type { ZoraComponentMeta } from '../../../types/authoring';

type SelectBindingMetaInput = Readonly<{
  readonly valueChangeDescription: string;
  readonly valueDescription: string;
}>;

type SelectBindingMeta = Readonly<{
  readonly bindings: UiComponentBindingMeta;
  readonly events: NonNullable<ZoraComponentMeta['events']>;
}>;

/*** Create the serializable Select bindings retained by both metadata registries. */
export function createSelectBindingMeta(input: SelectBindingMetaInput): SelectBindingMeta {
  const valueFields = [{ label: 'Value', path: 'value', type: 'string' }] as const;
  return {
    bindings: {
      events: {
        clear: {
          description: 'Runs when the selection is cleared.',
          label: 'Clear',
          payload: { eventType: 'select.clear', fields: [] },
        },
        searchChange: {
          description: 'Runs when the searchable option query changes.',
          label: 'Search change',
          payload: { eventType: 'select.searchChange', fields: valueFields },
        },
        valueChange: {
          description: input.valueChangeDescription,
          label: 'Value change',
          payload: { eventType: 'select.valueChange', fields: valueFields },
        },
      },
      props: {
        disabled: {
          acceptsFallback: true,
          acceptsTransforms: true,
          description: 'Whether the select is disabled.',
          label: 'Disabled',
          value: { type: 'boolean' },
        },
        options: {
          acceptsFallback: true,
          acceptsTransforms: true,
          description: 'Reactive serializable options rendered by the select.',
          label: 'Options',
          value: {
            fields: [
              { label: 'Value', path: '[].value', type: 'string' },
              { label: 'Label', path: '[].label', type: 'string' },
              { label: 'Disabled', path: '[].disabled', type: 'boolean' },
            ],
            itemType: 'object',
            type: 'array',
          },
        },
        searchable: {
          acceptsFallback: true,
          acceptsTransforms: true,
          description: 'Whether the option list exposes a search control.',
          label: 'Searchable',
          value: { type: 'boolean' },
        },
        searchValue: {
          acceptsFallback: true,
          acceptsTransforms: true,
          description: 'Current query for the searchable option list.',
          label: 'Search value',
          value: { type: 'string' },
        },
        value: {
          acceptsFallback: true,
          acceptsTransforms: true,
          description: input.valueDescription,
          label: 'Value',
          value: { type: 'string' },
        },
      },
    },
    events: {
      clear: {
        description: 'Emitted when the selection is cleared.',
        eventType: 'select.clear',
        label: 'Clear',
        payloadFields: [],
      },
      searchChange: {
        description: 'Emitted when the searchable option query changes.',
        eventType: 'select.searchChange',
        label: 'Search change',
        payloadFields: valueFields,
      },
      valueChange: {
        description: `Emitted when ${input.valueChangeDescription.slice(10).replace('Runs ', '')}`,
        eventType: 'select.valueChange',
        label: 'Value change',
        payloadFields: valueFields,
      },
    },
  };
}
