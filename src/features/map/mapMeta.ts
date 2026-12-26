import type { ZoraComponentMeta } from '../../types/authoring';

const coordinateItemSchema = [
  { key: 'latitude', schema: { category: 'Content', label: 'Latitude', type: 'number' } },
  { key: 'longitude', schema: { category: 'Content', label: 'Longitude', type: 'number' } },
] as const;

const cameraChangePayloadFields = [
  { label: 'Latitude', path: 'latitude', type: 'number' },
  { label: 'Longitude', path: 'longitude', type: 'number' },
  { label: 'Zoom', path: 'zoom', type: 'number' },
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
    props: {
      cameraTarget: {
        label: 'Camera target',
        description: 'Recenters the mounted map once each time the request id changes.',
        value: {
          type: 'object',
          fields: [
            { label: 'Request id', path: 'requestId', required: true, type: 'string' },
            { label: 'Latitude', path: 'center.latitude', required: true, type: 'number' },
            { label: 'Longitude', path: 'center.longitude', required: true, type: 'number' },
            { label: 'Zoom', path: 'zoom', required: true, type: 'number' },
          ],
        },
      },
    },
    events: {
      cameraChange: {
        label: 'Camera change',
        description: 'Runs when the map camera moves.',
        payload: { eventType: 'map.cameraChange', fields: cameraChangePayloadFields },
      },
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
    cameraChange: {
      label: 'Camera change',
      eventType: 'map.cameraChange',
      description: 'Emitted when the map camera moves.',
      payloadFields: cameraChangePayloadFields,
    },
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
    cameraTarget: {
      type: 'object',
      category: 'Content',
      label: 'Camera target',
      itemSchema: [
        { key: 'requestId', schema: { category: 'Content', label: 'Request id', type: 'string' } },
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
        {
          key: 'appearance',
          schema: {
            type: 'object',
            category: 'Style',
            label: 'Appearance',
            itemSchema: [
              {
                key: 'imageUri',
                schema: {
                  category: 'Content',
                  label: 'Image',
                  type: 'media',
                  mediaKinds: ['image'],
                },
              },
              {
                key: 'selectedImageUri',
                schema: {
                  category: 'Content',
                  label: 'Selected image',
                  type: 'media',
                  mediaKinds: ['image'],
                },
              },
              {
                key: 'anchor',
                schema: {
                  type: 'object',
                  category: 'Layout',
                  label: 'Anchor',
                  itemSchema: [
                    { key: 'x', schema: { category: 'Layout', label: 'X', type: 'number' } },
                    { key: 'y', schema: { category: 'Layout', label: 'Y', type: 'number' } },
                  ],
                },
              },
            ],
          },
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
    showSelectedSummary: {
      type: 'boolean',
      category: 'Selection',
      label: 'Show selected summary',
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
