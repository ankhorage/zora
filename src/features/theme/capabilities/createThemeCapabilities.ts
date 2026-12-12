import { COLOR_HARMONIES } from '@ankhorage/color-theory';
import type { Capability } from '@ankhorage/contracts/capability';
import type { DataSchema } from '@ankhorage/contracts/data';

const OWNER = '@ankhorage/zora';

const themeModeSchema: DataSchema = {
  type: 'object',
  required: ['primaryColor', 'harmony'],
  properties: {
    primaryColor: { type: 'string', title: 'Primary color' },
    harmony: { type: 'string', title: 'Harmony', enum: [...COLOR_HARMONIES] },
  },
};

const themeConfigSchema: DataSchema = {
  type: 'object',
  title: 'Theme config',
  required: ['id', 'name', 'light', 'dark'],
  properties: {
    id: { type: 'string', title: 'Theme ID' },
    name: { type: 'string', title: 'Theme name' },
    light: themeModeSchema,
    dark: themeModeSchema,
    tokens: { type: 'object', additionalProperties: true },
    recipes: { type: 'object', additionalProperties: true },
  },
};

const diagnosticsSchema: DataSchema = {
  type: 'array',
  title: 'Diagnostics',
  items: {
    type: 'object',
    required: ['code', 'message', 'mode', 'path', 'severity'],
    properties: {
      code: { type: 'string' },
      message: { type: 'string' },
      mode: { type: 'string', enum: ['light', 'dark'] },
      path: { type: 'string' },
      severity: { type: 'string', enum: ['error'] },
    },
  },
};

/*** Publishes the canonical, independently callable ZORA theme operations. */
export function createThemeCapabilities(): readonly Capability[] {
  return [
    {
      id: 'zora.theme.compile',
      owner: OWNER,
      access: ['invoke'],
      binding: { kind: 'action', bindableAs: ['target'] },
      label: 'Compile theme',
      description: 'Compile a canonical theme config into computed Light and Dark themes.',
      input: {
        schema: {
          type: 'object',
          required: ['themeConfig'],
          properties: {
            themeConfig: themeConfigSchema,
            selectionTargets: {
              type: 'object',
              additionalProperties: true,
              description: 'Optional measurable swatch selection targets per mode.',
            },
          },
        },
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            themeConfig: themeConfigSchema,
            light: { type: 'object', additionalProperties: true },
            dark: { type: 'object', additionalProperties: true },
            diagnostics: diagnosticsSchema,
            provenance: { type: 'array', items: { type: 'object', additionalProperties: true } },
          },
        },
      },
    },
    {
      id: 'zora.theme.createConfig',
      owner: OWNER,
      access: ['invoke'],
      binding: { kind: 'action', bindableAs: ['target'] },
      label: 'Create theme config',
      description: 'Convert a ZORA theme seed into canonical Light and Dark theme config.',
      input: {
        schema: {
          type: 'object',
          required: ['id', 'name', 'primaryColor', 'harmony'],
          properties: {
            id: { type: 'string', title: 'Theme ID' },
            name: { type: 'string', title: 'Theme name' },
            primaryColor: { type: 'string', title: 'Primary color' },
            harmony: { type: 'string', title: 'Harmony', enum: [...COLOR_HARMONIES] },
          },
        },
      },
      output: { schema: themeConfigSchema },
    },
  ];
}
