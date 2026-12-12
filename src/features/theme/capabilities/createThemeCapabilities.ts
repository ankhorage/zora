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

const selectionTargetSchema: DataSchema = {
  type: 'object',
  required: ['id', 'swatch', 'target', 'contexts', 'tiePolicy'],
  properties: {
    id: { type: 'string' },
    swatch: { type: 'string' },
    target: { type: 'object', additionalProperties: true },
    contexts: { type: 'array', items: { type: 'object', additionalProperties: true } },
    tiePolicy: { type: 'string' },
  },
};

const selectionTargetsSchema: DataSchema = {
  type: 'object',
  description: 'Optional measurable swatch selection targets per mode.',
  properties: {
    light: { type: 'array', items: selectionTargetSchema },
    dark: { type: 'array', items: selectionTargetSchema },
  },
};

const diagnosticsSchema: DataSchema = {
  type: 'array',
  title: 'Diagnostics',
  items: {
    type: 'object',
    required: ['code', 'message', 'mode', 'path', 'severity'],
    properties: {
      code: {
        type: 'string',
        enum: [
          'generated-output-divergence',
          'missing-target-swatch',
          'unresolved-selection-target',
        ],
      },
      message: { type: 'string' },
      mode: { type: 'string', enum: ['light', 'dark'] },
      path: { type: 'string' },
      severity: { type: 'string', enum: ['error'] },
    },
  },
};

const provenanceSchema: DataSchema = {
  type: 'array',
  title: 'Provenance',
  items: {
    type: 'object',
    required: ['path', 'origin', 'owner'],
    properties: {
      path: { type: 'string' },
      origin: { type: 'string', enum: ['defaulted', 'derived', 'direct'] },
      owner: { type: 'string' },
      inputs: { type: 'array', items: { type: 'string' } },
    },
  },
};

const computedModeSchema: DataSchema = {
  type: 'object',
  required: ['mode', 'generated', 'surfaceTheme', 'selections', 'diagnostics', 'provenance'],
  properties: {
    mode: { type: 'string', enum: ['light', 'dark'] },
    generated: { type: 'object', additionalProperties: true },
    surfaceTheme: { type: 'object', additionalProperties: true },
    selections: {
      type: 'array',
      items: {
        type: 'object',
        required: ['request', 'result'],
        properties: {
          request: selectionTargetSchema,
          result: { type: 'object', additionalProperties: true, nullable: true },
        },
      },
    },
    diagnostics: diagnosticsSchema,
    provenance: provenanceSchema,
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
            selectionTargets: selectionTargetsSchema,
          },
        },
      },
      output: {
        schema: {
          type: 'object',
          required: ['themeConfig', 'light', 'dark', 'diagnostics', 'provenance'],
          properties: {
            themeConfig: themeConfigSchema,
            light: computedModeSchema,
            dark: computedModeSchema,
            diagnostics: diagnosticsSchema,
            provenance: provenanceSchema,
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
