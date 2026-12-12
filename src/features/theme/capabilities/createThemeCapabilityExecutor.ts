import { COLOR_HARMONIES } from '@ankhorage/color-theory';
import type { ThemeConfig, ThemeModeConfig } from '@ankhorage/contracts';
import type { DataSourceDiagnostic } from '@ankhorage/contracts/data';
import type {
  RuntimeCapabilityExecutionArgs,
  RuntimeCapabilityExecutionResult,
  RuntimeCapabilityExecutor,
} from '@ankhorage/runtime';
import { isRecord } from '@ankhorage/utility/object';

import type {
  ZoraTheme,
  ZoraThemeCompilationOptions,
  ZoraThemeSelectionTarget,
} from '#zora/types/themeNode';

import { compileZoraTheme } from '../application/use-cases/compileZoraTheme';
import { createZoraThemeConfig } from '../application/use-cases/createZoraThemeConfig';

/*** Executes the published ZORA theme capabilities through the canonical runtime executor contract. */
export function createThemeCapabilityExecutor(): RuntimeCapabilityExecutor {
  return (args) => Promise.resolve(executeThemeCapability(args));
}

/*** Route one capability invocation to the existing theme use case that owns it. */
function executeThemeCapability(
  args: RuntimeCapabilityExecutionArgs,
): RuntimeCapabilityExecutionResult {
  switch (args.capability) {
    case 'zora.theme.createConfig':
      return run(args.capability, () => createZoraThemeConfig(readSeed(args.input)));
    case 'zora.theme.compile':
      return run(args.capability, () => {
        const input = readRecord(args.input, 'input');
        return compileZoraTheme(readThemeConfig(input.themeConfig), readOptions(input));
      });
    default:
      return failure(
        args.capability,
        'missing-operation',
        'Capability is not a ZORA theme operation.',
      );
  }
}

/*** Execute one use case and project its result or failure into a serializable execution result. */
function run(capability: string, execute: () => unknown): RuntimeCapabilityExecutionResult {
  try {
    // JSON normalization drops `undefined` members that Surface themes carry, keeping data serializable.
    const data: unknown = JSON.parse(JSON.stringify(execute()));
    return {
      ok: true,
      data: data as Extract<RuntimeCapabilityExecutionResult, { ok: true }>['data'],
    };
  } catch (error) {
    return failure(
      capability,
      'invalid-config',
      error instanceof Error ? error.message : String(error),
    );
  }
}

/*** Describe one failed invocation as a canonical runtime diagnostic result. */
function failure(
  capability: string,
  code: string,
  message: string,
): RuntimeCapabilityExecutionResult {
  const diagnostic: DataSourceDiagnostic = { code, message, severity: 'error', path: capability };
  return { ok: false, diagnostics: [diagnostic] };
}

function readRecord(value: unknown, path: string): Record<string, unknown> {
  if (!isRecord(value)) throw new Error(`Expected ${path} to be an object.`);
  return value;
}

function readString(value: unknown, path: string): string {
  if (typeof value !== 'string') throw new Error(`Expected ${path} to be a string.`);
  return value;
}

function readHarmony(value: unknown, path: string): ThemeModeConfig['harmony'] {
  const harmony = COLOR_HARMONIES.find((candidate) => candidate === value);
  if (harmony === undefined)
    throw new Error(`Expected ${path} to be one of ${COLOR_HARMONIES.join(', ')}.`);
  return harmony;
}

function readSeed(input: unknown): ZoraTheme {
  const record = readRecord(input, 'input');
  return {
    id: readString(record.id, 'input.id'),
    name: readString(record.name, 'input.name'),
    primaryColor: readString(record.primaryColor, 'input.primaryColor'),
    harmony: readHarmony(record.harmony, 'input.harmony'),
  };
}

function readMode(value: unknown, path: string): ThemeModeConfig {
  const record = readRecord(value, path);
  return {
    primaryColor: readString(record.primaryColor, `${path}.primaryColor`),
    harmony: readHarmony(record.harmony, `${path}.harmony`),
  };
}

/*** Validate the canonical theme source; tokens and recipes remain owned by their contract. */
function readThemeConfig(value: unknown): ThemeConfig {
  const record = readRecord(value, 'input.themeConfig');
  return {
    ...(record as Partial<ThemeConfig>),
    id: readString(record.id, 'input.themeConfig.id'),
    name: readString(record.name, 'input.themeConfig.name'),
    light: readMode(record.light, 'input.themeConfig.light'),
    dark: readMode(record.dark, 'input.themeConfig.dark'),
  };
}

function readSelectionTargets(
  value: unknown,
  path: string,
): ZoraThemeSelectionTarget[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) throw new Error(`Expected ${path} to be an array.`);
  return value as ZoraThemeSelectionTarget[];
}

function readOptions(input: Record<string, unknown>): ZoraThemeCompilationOptions {
  if (input.selectionTargets === undefined) return {};
  const targets = readRecord(input.selectionTargets, 'input.selectionTargets');
  const light = readSelectionTargets(targets.light, 'input.selectionTargets.light');
  const dark = readSelectionTargets(targets.dark, 'input.selectionTargets.dark');
  return { selectionTargets: { ...(light && { light }), ...(dark && { dark }) } };
}
