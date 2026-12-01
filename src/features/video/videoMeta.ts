import type { ZoraComponentMeta } from '../../types/authoring';

export const videoMeta = {
  name: 'Video',
  category: 'component',
  description: 'Plays an authored video with themed transport controls.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Video',
    defaultProps: { aspectRatio: 16 / 9, contentFit: 'contain', volume: 1 },
  },
  props: {
    source: {
      type: 'media',
      category: 'Content',
      label: 'Video source',
      mediaKinds: ['video'],
      authoring: { authority: 'instance' },
    },
    poster: {
      type: 'media',
      category: 'Content',
      label: 'Poster image',
      mediaKinds: ['image'],
      authoring: { authority: 'instance' },
    },
    aspectRatio: {
      type: 'number',
      category: 'Layout',
      label: 'Aspect ratio',
      default: 16 / 9,
      authoring: { authority: 'instance' },
    },
    contentFit: {
      type: 'enum',
      category: 'Layout',
      label: 'Content fit',
      enum: ['contain', 'cover', 'fill'],
      default: 'contain',
      authoring: { authority: 'instance' },
    },
    volume: {
      type: 'number',
      category: 'Playback',
      label: 'Volume',
      default: 1,
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
