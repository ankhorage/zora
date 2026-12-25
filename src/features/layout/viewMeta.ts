import {
  BOX_PAINT_PROPS,
  CHESS_ALLOWED_CHILDREN,
  CONTAINER_ALLOWED_CHILDREN,
  GAME_ALLOWED_CHILDREN,
  PAINT_COLOR_VALUE,
} from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import {
  LAYOUT_PROPS,
  RELATIVE_WIDTH_PROPS,
  RESPONSIVE_FLEX_GAP_PROPS,
  RESPONSIVE_FLEX_ITEM_PROPS,
  SAFE_AREA_EDGES,
} from './constants';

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
    ...RESPONSIVE_FLEX_GAP_PROPS,
    ...RESPONSIVE_FLEX_ITEM_PROPS,
    when: {
      category: 'Layout',
      label: 'Visible when',
      responsive: true,
      type: 'boolean',
    },
    safeArea: {
      category: 'Layout',
      default: [],
      enum: SAFE_AREA_EDGES,
      label: 'Safe area edges',
      type: 'array',
    },
    direction: {
      type: 'enum',
      category: 'Layout',
      enum: ['row', 'column'],
      responsive: true,
    },
    align: {
      type: 'enum',
      category: 'Layout',
      enum: ['flex-start', 'center', 'flex-end', 'stretch', 'baseline'],
      responsive: true,
    },
    justify: {
      type: 'enum',
      category: 'Layout',
      enum: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
      responsive: true,
    },
    wrap: { type: 'enum', category: 'Layout', enum: ['nowrap', 'wrap'], responsive: true },
    ...BOX_PAINT_PROPS,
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
        { key: 'color', schema: { category: 'Style', label: 'Color', ...PAINT_COLOR_VALUE } },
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
            enum: ['cover', 'contain', 'stretch', 'center', 'none'],
          },
        },
        {
          key: 'position',
          schema: {
            type: 'object',
            category: 'Style',
            label: 'Image position (fit none)',
            fields: [
              {
                key: 'x',
                required: true,
                schema: { type: 'number' },
              },
              {
                key: 'y',
                required: true,
                schema: { type: 'number' },
              },
            ],
          },
        },
        {
          key: 'colors',
          schema: {
            category: 'Style',
            label: 'Gradient colors',
            type: 'array',
            elementSchema: PAINT_COLOR_VALUE,
          },
        },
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
