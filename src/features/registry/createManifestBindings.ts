import type { UiBindableValueMeta, UiComponentBindingMeta } from '@ankhorage/contracts';

import type { ZoraComponentMeta, ZoraComponentPropSchema } from '../../types/authoring';

/*** Derives scalar bindings and normalized events from explicit component authoring schemas. */
export function createManifestBindings(
  props: ZoraComponentMeta['props'],
  events: ZoraComponentMeta['events'] = {},
): UiComponentBindingMeta {
  return {
    props: Object.fromEntries(
      Object.entries(props)
        .filter(([, schema]) => schema.type !== 'action')
        .map(([key, schema]) => [
          key,
          {
            label: schema.label ?? key,
            acceptsFallback: true,
            acceptsTransforms: true,
            value: createBindableValue(schema),
          },
        ]),
    ),
    events: Object.fromEntries(
      Object.entries(events).map(([key, event]) => [
        key,
        {
          label: event.label,
          payload: { eventType: event.eventType, fields: event.payloadFields ?? [] },
        },
      ]),
    ),
  };
}

/*** Maps one authoring schema to its bindable value, keeping the accepted color domain. */
function createBindableValue(schema: ZoraComponentPropSchema): UiBindableValueMeta {
  const { type, colorDomain, elementSchema } = schema;
  if (type === 'color') return { type, colorDomain };
  if (type === 'array') {
    return elementSchema?.type === 'color'
      ? { type, itemType: 'color', colorDomain: elementSchema.colorDomain }
      : { type };
  }
  if (type === 'boolean' || type === 'number') return { type };
  if (type === 'object' && schema.fields) return { type };
  if (type === 'media' || type === 'imageAsset') return { type: 'imageAsset' };
  if (type === 'spacing' || type === 'radius') return { type: 'unknown' };
  const isNumericEnum =
    type === 'enum' &&
    Boolean(schema.enum?.length) &&
    schema.enum?.every((value) => typeof value === 'number');
  return { type: isNumericEnum ? 'number' : 'string' };
}
