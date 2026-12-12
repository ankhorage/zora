import type { ZoraComponentMeta } from '../../types/authoring';

const coordinateItemSchema = [
  { key: 'latitude', schema: { category: 'Content', label: 'Latitude', type: 'number' } },
  { key: 'longitude', schema: { category: 'Content', label: 'Longitude', type: 'number' } },
] as const;

export const mapMeta = {
  name: 'Map',
  category: 'component',
  description:
    'Visual decision-support map with serializable markers. Not a source of verified measurements.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Map' },
  bindings: {
    events: {
      markerPress: {
        label: 'Marker press',
        description: 'Runs when a map marker is pressed.',
        payload: {
          eventType: 'map.markerPress',
          fields: [{ label: 'Marker id', path: 'id', type: 'string' }],
        },
      },
    },
  },
  events: {
    markerPress: {
      label: 'Marker press',
      eventType: 'map.markerPress',
      description: 'Emitted when a map marker is pressed.',
      payloadFields: [{ label: 'Marker id', path: 'id', type: 'string' }],
    },
  },
  props: {
    camera: {
      type: 'object',
      category: 'Content',
      label: 'Camera',
      itemSchema: [
        {
          key: 'center',
          schema: {
            type: 'object',
            category: 'Content',
            label: 'Center',
            itemSchema: coordinateItemSchema,
          },
        },
        { key: 'zoom', schema: { category: 'Content', label: 'Zoom', type: 'number' } },
        { key: 'bearing', schema: { category: 'Content', label: 'Bearing', type: 'number' } },
        { key: 'pitch', schema: { category: 'Content', label: 'Pitch', type: 'number' } },
      ],
      authoring: { authority: 'instance' },
    },
    markers: {
      type: 'array',
      category: 'Content',
      label: 'Markers',
      itemSchema: [
        { key: 'id', schema: { category: 'Content', label: 'Id', type: 'string' } },
        ...coordinateItemSchema,
        { key: 'title', schema: { category: 'Content', label: 'Title', type: 'string' } },
        {
          key: 'description',
          schema: { category: 'Content', label: 'Description', type: 'string' },
        },
      ],
      authoring: { authority: 'instance' },
    },
    selectedMarkerId: {
      type: 'string',
      category: 'Selection',
      label: 'Selected marker id',
      authoring: { authority: 'instance' },
    },
    accessibilityLabel: {
      type: 'string',
      category: 'Accessibility',
      label: 'Accessibility label',
      authoring: { authority: 'instance' },
    },
    height: {
      type: 'number',
      category: 'Layout',
      label: 'Height',
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
