import type { ZoraComponentMeta } from '../../types/authoring';

const coordinateItemSchema = [
  { key: 'latitude', schema: { type: 'number', category: 'Content', label: 'Latitude' } },
  { key: 'longitude', schema: { type: 'number', category: 'Content', label: 'Longitude' } },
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
          fields: [{ path: 'id', type: 'string', label: 'Marker id' }],
        },
      },
    },
  },
  events: {
    markerPress: {
      label: 'Marker press',
      eventType: 'map.markerPress',
      description: 'Emitted when a map marker is pressed.',
      payloadFields: [{ path: 'id', type: 'string', label: 'Marker id' }],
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
        { key: 'zoom', schema: { type: 'number', category: 'Content', label: 'Zoom' } },
        { key: 'bearing', schema: { type: 'number', category: 'Content', label: 'Bearing' } },
        { key: 'pitch', schema: { type: 'number', category: 'Content', label: 'Pitch' } },
      ],
      authoring: { authority: 'instance' },
    },
    markers: {
      type: 'array',
      category: 'Content',
      label: 'Markers',
      itemSchema: [
        { key: 'id', schema: { type: 'string', category: 'Content', label: 'Id' } },
        ...coordinateItemSchema,
        { key: 'title', schema: { type: 'string', category: 'Content', label: 'Title' } },
        {
          key: 'description',
          schema: { type: 'string', category: 'Content', label: 'Description' },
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
