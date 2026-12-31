import type { ZoraThemeRecipeMeta } from '../../../types/theme-recipe';

export const cardThemeRecipeMeta = {
  name: 'Card',
  kind: 'component',
  description: 'Maps global rhythm and surface tokens into Card presentation.',
  fields: {
    tone: {
      type: 'choice',
      label: 'Tone',
      options: ['default', 'subtle', 'outline'],
      default: 'default',
    },
    padding: {
      description: 'When unset, Card keeps its compact-aware spacing default.',
      label: 'Padding',
      tokenFamily: 'spacing',
      type: 'token',
    },
    radius: {
      description: 'When unset, Card keeps its compact-aware radius default.',
      label: 'Corner radius',
      tokenFamily: 'radii',
      type: 'token',
    },
    compact: {
      default: false,
      label: 'Compact',
      type: 'boolean',
    },
  },
} as const satisfies ZoraThemeRecipeMeta;
