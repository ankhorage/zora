import type { ZoraComponentMeta } from '../../types/authoring';

export const audioMeta = {
  name: 'Audio',
  category: 'component',
  description:
    'Plays one authored audio asset with themed playback, seek, progress, and volume controls.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Audio' },
  props: {
    source: {
      type: 'media',
      category: 'Content',
      label: 'Source',
      mediaKinds: ['audio'],
      authoring: { authority: 'instance' },
    },
  },
} as const satisfies ZoraComponentMeta;
