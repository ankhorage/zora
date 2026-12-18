import {
  CHESS_ALLOWED_CHILDREN,
  CONTAINER_ALLOWED_CHILDREN,
  GAME_ALLOWED_CHILDREN,
} from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { LAYOUT_PROPS, RELATIVE_WIDTH_PROPS, SAFE_AREA_EDGES } from './constants';

export const viewMeta = {
  name: 'View',
  category: 'foundation',
  directManifestNode: true,
  allowedChildren: [
    ...CONTAINER_ALLOWED_CHILDREN,
    'Field',
    ...CHESS_ALLOWED_CHILDREN,
    ...GAME_ALLOWED_CHILDREN,
  ],
  props: {
    ...LAYOUT_PROPS,
    ...RELATIVE_WIDTH_PROPS,
    safeArea: {
      category: 'Layout',
      default: [],
      enum: SAFE_AREA_EDGES,
      label: 'Safe area edges',
      type: 'array',
    },
    direction: { type: 'enum', category: 'Layout', enum: ['row', 'column'] },
    gap: { category: 'Spacing', type: 'spacing' },
    rowGap: { category: 'Spacing', type: 'spacing' },
    columnGap: { category: 'Spacing', type: 'spacing' },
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
    bg: { category: 'Style', type: 'color' },
    borderColor: { category: 'Style', type: 'color' },
    borderWidth: { category: 'Style', type: 'number' },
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
        { key: 'color', schema: { category: 'Style', label: 'Color', type: 'color' } },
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
        { key: 'colors', schema: { category: 'Style', label: 'Gradient colors', type: 'array' } },
        {
          key: 'locations',
          schema: { category: 'Style', label: 'Gradient locations', type: 'array' },
        },
        { key: 'start', schema: { category: 'Style', label: 'Gradient start', type: 'object' } },
        { key: 'end', schema: { category: 'Style', label: 'Gradient end', type: 'object' } },
      ],
    },
  },
} as const satisfies ZoraComponentMeta;
