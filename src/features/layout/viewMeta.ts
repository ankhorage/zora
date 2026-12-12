import {
  CHESS_ALLOWED_CHILDREN,
  CONTAINER_ALLOWED_CHILDREN,
  GAME_ALLOWED_CHILDREN,
} from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { LAYOUT_PROPS } from './constants';

export const viewMeta = {
  name: 'View',
  category: 'foundation',
  directManifestNode: true,
  allowedChildren: [
    ...CONTAINER_ALLOWED_CHILDREN,
    ...CHESS_ALLOWED_CHILDREN,
    ...GAME_ALLOWED_CHILDREN,
  ],
  props: {
    ...LAYOUT_PROPS,
    direction: { type: 'enum', category: 'Layout', enum: ['row', 'column'] },
    gap: { type: 'spacing', category: 'Spacing' },
    rowGap: { type: 'spacing', category: 'Spacing' },
    columnGap: { type: 'spacing', category: 'Spacing' },
    align: {
      type: 'enum',
      category: 'Layout',
      enum: ['flex-start', 'center', 'flex-end', 'stretch', 'baseline'],
    },
    justify: {
      type: 'enum',
      category: 'Layout',
      enum: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
    },
    wrap: { type: 'enum', category: 'Layout', enum: ['nowrap', 'wrap'] },
    bg: { type: 'color', category: 'Style' },
    borderColor: { type: 'color', category: 'Style' },
    borderWidth: { type: 'number', category: 'Style' },
    backgroundLayers: {
      type: 'array',
      category: 'Style',
      label: 'Background layers',
      itemSchema: [
        {
          key: 'type',
          schema: {
            type: 'enum',
            category: 'Style',
            label: 'Layer type',
            enum: ['color', 'image', 'gradient'],
          },
        },
        { key: 'color', schema: { type: 'color', category: 'Style', label: 'Color' } },
        {
          key: 'source',
          schema: { type: 'media', category: 'Style', label: 'Image', mediaKinds: ['image'] },
        },
        {
          key: 'fit',
          schema: {
            type: 'enum',
            category: 'Style',
            label: 'Image fit',
            enum: ['cover', 'contain', 'stretch', 'center'],
          },
        },
        { key: 'colors', schema: { type: 'array', category: 'Style', label: 'Gradient colors' } },
        {
          key: 'locations',
          schema: { type: 'array', category: 'Style', label: 'Gradient locations' },
        },
        { key: 'start', schema: { type: 'object', category: 'Style', label: 'Gradient start' } },
        { key: 'end', schema: { type: 'object', category: 'Style', label: 'Gradient end' } },
      ],
    },
  },
} as const satisfies ZoraComponentMeta;
