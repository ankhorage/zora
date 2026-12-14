import type { ZoraComponentMeta } from '../../types/authoring';

export const themeModeToggleMeta = {
  name: 'ThemeModeToggle',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Theme mode toggle',
    defaultProps: {
      size: 'm',
    },
  },
  props: {
    disabled: {
      category: 'Behavior',
      default: false,
      label: 'Disabled',
      type: 'boolean',
    },
    size: {
      type: 'enum',
      category: 'Style',
      label: 'Size',
      enum: ['s', 'm', 'l'],
      default: 'm',
    },
  },
} as const satisfies ZoraComponentMeta;
