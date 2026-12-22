import type { ZoraComponentMeta } from '../../types/authoring';

export const uploaderMeta = {
  name: 'Uploader',
  category: 'pattern',
  directManifestNode: true,
  allowedChildren: [],
  description:
    'Selects files with Expo pickers; bind upload and removal requests to application actions.',
  bindings: {
    props: {
      value: {
        value: {
          type: 'object',
          fields: [
            { path: 'kind', type: 'string' },
            { path: 'uri', type: 'string' },
            { path: 'url', type: 'string' },
            { path: 'fileName', type: 'string' },
            { path: 'contentType', type: 'string' },
            { path: 'sizeBytes', type: 'number' },
            { path: 'bucket', type: 'string' },
            { path: 'path', type: 'string' },
            { path: 'publicUrl', type: 'string' },
          ],
        },
        acceptsFallback: true,
      },
    },
  },
  events: {
    valueChange: {
      label: 'Value change',
      eventType: 'uploader.valueChange',
      payloadFields: [{ path: 'value', type: 'object' }],
    },
    uploadRequest: {
      label: 'Upload request',
      eventType: 'uploader.uploadRequest',
      payloadFields: [{ path: 'asset', type: 'object' }],
    },
    removeRequest: {
      label: 'Remove request',
      eventType: 'uploader.removeRequest',
      payloadFields: [{ path: 'asset', type: 'object' }],
    },
    validationError: {
      label: 'Validation error',
      eventType: 'uploader.validationError',
      payloadFields: [{ path: 'message', type: 'string' }],
    },
  },
  props: {
    presentation: {
      type: 'enum',
      category: 'Layout',
      default: 'field',
      enum: ['field', 'button'],
    },
    actionLabel: { category: 'Content', label: 'Action label', type: 'string' },
    type: { type: 'enum', category: 'Selection', enum: ['image', 'video', 'document', 'file'] },
    accept: { category: 'Validation', type: 'string' },
    maxSizeBytes: { category: 'Validation', type: 'number' },
    explorerItems: { category: 'Selection', label: 'App-owned collection', type: 'array' },
    required: { category: 'Validation', type: 'boolean' },
    disabled: { category: 'State', type: 'boolean' },
    readOnly: { category: 'State', type: 'boolean' },
    label: { category: 'Content', type: 'string' },
    description: { category: 'Content', type: 'string' },
    helperText: { category: 'Content', type: 'string' },
    errorText: { category: 'State', type: 'string' },
    uploadState: { type: 'enum', category: 'State', enum: ['idle', 'uploading', 'removing'] },
    uploadProgress: { category: 'State', type: 'number' },
    aspectRatio: { category: 'Layout', type: 'number' },
  },
} as const satisfies ZoraComponentMeta;
