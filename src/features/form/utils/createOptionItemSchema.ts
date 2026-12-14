import type { ZoraComponentPropArrayItemSchema } from '../../../types/authoring';

/*** Create the common authoring schema for a selectable form option. */
export function createOptionItemSchema(
  details: readonly ZoraComponentPropArrayItemSchema[],
): readonly ZoraComponentPropArrayItemSchema[] {
  return [
    {
      key: 'value',
      schema: { category: 'Content', label: 'Value', type: 'string' },
    },
    {
      key: 'label',
      schema: { category: 'Content', label: 'Label', type: 'string' },
    },
    ...details,
    {
      key: 'disabled',
      schema: { category: 'State', default: false, label: 'Disabled', type: 'boolean' },
    },
  ];
}
