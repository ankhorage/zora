import { COLOR_HARMONIES } from '@ankhorage/color-theory';
import type { Capability } from '@ankhorage/contracts/capability';
import type { DataSchema } from '@ankhorage/contracts/data';

const OWNER = '@ankhorage/zora';

const themeModeSchema: DataSchema = {
  type: 'object',
  required: ['primaryColor', 'harmony'],
  properties: {
    primaryColor: { title: 'Primary color', type: 'string' },
    harmony: { type: 'string', title: 'Harmony', enum: [...COLOR_HARMONIES] },
  },
};

const themeConfigSchema: DataSchema = {
  type: 'object',
  title: 'Theme config',
  required: ['id', 'name', 'light', 'dark'],
  properties: {
    id: { title: 'Theme ID', type: 'string' },
    name: { title: 'Theme name', type: 'string' },
    light: themeModeSchema,
    dark: themeModeSchema,
    tokens: { additionalProperties: true, type: 'object' },
    recipes: { additionalProperties: true, type: 'object' },
  },
};

const selectionTargetSchema: DataSchema = {
  type: 'object',
  required: ['id', 'swatch', 'target', 'contexts', 'tiePolicy'],
  properties: {
    id: { type: 'string' },
    swatch: { type: 'string' },
    target: { additionalProperties: true, type: 'object' },
    contexts: { type: 'array', items: { additionalProperties: true, type: 'object' } },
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
    generated: { additionalProperties: true, type: 'object' },
    surfaceTheme: { additionalProperties: true, type: 'object' },
    selections: {
      type: 'array',
      items: {
        type: 'object',
        required: ['request', 'result'],
        properties: {
          request: selectionTargetSchema,
          result: { additionalProperties: true, nullable: true, type: 'object' },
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
            id: { title: 'Theme ID', type: 'string' },
            name: { title: 'Theme name', type: 'string' },
            primaryColor: { title: 'Primary color', type: 'string' },
            harmony: { type: 'string', title: 'Harmony', enum: [...COLOR_HARMONIES] },
          },
        },
      },
      output: { schema: themeConfigSchema },
    },
  ];
}
