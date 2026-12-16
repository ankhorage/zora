#!/usr/bin/env bun

import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { loadOwnerApis } from './owner-api.ts';
import { analyzeScreenImageAsync } from './recognition/analyzeScreenImageAsync.ts';
import { assertScreenComponentMeta } from './recognition/assertScreenComponentMeta.ts';
import type {
  ImageRecognitionApi,
  ScreenComponentMeta,
  ScreenOcrOptions,
} from './types/screenRecognition.ts';
import { assertNonEmptyString } from './utils/assertNonEmptyString.ts';
import { assertRecord } from './utils/assertRecord.ts';
import { isRecord } from './utils/isRecord.ts';
import { runSkillCli } from './utils/runSkillCli.ts';

const DEVTOOLS_PACKAGE_NAME = '@ankhorage/devtools';
const IMAGE_PACKAGE_NAME = '@ankhorage/image';
const IMAGE_OCR_SPECIFIER = `${IMAGE_PACKAGE_NAME}/ocr`;

interface AnalyzeScreenInput {
  readonly image: string;
  readonly screen: {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly title?: string;
  };
  readonly minConfidence?: number;
  readonly ocr?: ScreenOcrOptions;
}

interface ScreenAnalysisRuntime {
  readonly api: ImageRecognitionApi;
  readonly imageVersion: string;
}

/*** Analyze one supplied UI screen with current owner metadata and released Image recognition primitives. */
export async function analyzeScreenAsync(
  input: unknown,
  targetDirectory = process.cwd(),
): Promise<Record<string, unknown>> {
  const parsedInput = readAnalyzeScreenInput(input, targetDirectory);
  const owners = await loadOwnerApis(targetDirectory);
  const components = readComponentCatalog(owners.zoraMetadata.ZORA_COMPONENT_META);
  const unresolvedComponentName = resolveUnresolvedComponentName(components);
  const runtime = await loadScreenAnalysisRuntime(targetDirectory);
  const imagePath = resolve(targetDirectory, parsedInput.image);
  const analysis = await analyzeScreenImageAsync(runtime.api, imagePath, {
    components,
    screen: parsedInput.screen,
    ...(unresolvedComponentName ? { unresolvedComponentName } : {}),
    ...(parsedInput.minConfidence === undefined
      ? {}
      : { minConfidence: parsedInput.minConfidence }),
    ...(parsedInput.ocr ? { ocr: parsedInput.ocr } : {}),
  });
  return {
    componentCount: components.length,
    componentNames: components.map((component) => component.name).sort(),
    owners: { ...owners.versions, image: runtime.imageVersion },
    ...(unresolvedComponentName ? { unresolvedComponentName } : {}),
    ...analysis,
  };
}

/*** Load Image recognition through the installed Devtools dependency boundary. */
async function loadScreenAnalysisRuntime(targetDirectory: string): Promise<ScreenAnalysisRuntime> {
  const devtoolsManifestPath = await resolveDevtoolsManifestPath(targetDirectory);
  const devtoolsRequire = createRequire(devtoolsManifestPath);
  const recognition = await importImageModuleAsync(devtoolsRequire, IMAGE_PACKAGE_NAME);
  const ocr = await importImageModuleAsync(devtoolsRequire, IMAGE_OCR_SPECIFIER);
  assertRecord(recognition.module, IMAGE_PACKAGE_NAME);
  assertRecord(ocr.module, IMAGE_OCR_SPECIFIER);
  const api = { ...recognition.module, recognizeTextAsync: ocr.module.recognizeTextAsync };
  assertImageRecognitionApi(api);
  return { api, imageVersion: await readPackageVersionAsync(recognition.path) };
}

/*** Import one public Image entrypoint through the Devtools dependency boundary. */
async function importImageModuleAsync(
  devtoolsRequire: ReturnType<typeof createRequire>,
  specifier: string,
): Promise<{ readonly module: unknown; readonly path: string }> {
  try {
    const path = devtoolsRequire.resolve(specifier);
    return { module: await import(pathToFileURL(path).href), path };
  } catch (error) {
    throw new Error(
      `zora-designer screen analysis requires ${specifier} through the installed @ankhorage/devtools dependency. Update Devtools through the normal release/Renovate workflow and retry.`,
      { cause: error },
    );
  }
}

/*** Read the version of the installed Image package that owns a resolved entry file. */
async function readPackageVersionAsync(entryPath: string): Promise<string> {
  const manifest = await findImageManifestAsync(dirname(entryPath));
  assertNonEmptyString(manifest.version, '@ankhorage/image version');
  return manifest.version;
}

/*** Walk upward to the Image package manifest, because its exports hide `package.json`. */
async function findImageManifestAsync(directory: string): Promise<Record<string, unknown>> {
  try {
    const manifest: unknown = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'));
    if (isRecord(manifest) && manifest.name === IMAGE_PACKAGE_NAME) return manifest;
  } catch {
    // Keep walking: directories without a readable manifest are not the package root.
  }
  const parent = dirname(directory);
  if (parent === directory) {
    throw new Error(`Cannot locate the ${IMAGE_PACKAGE_NAME} package manifest.`);
  }
  return findImageManifestAsync(parent);
}

/*** Resolve the installed Devtools package manifest used as the dependency-resolution anchor. */
async function resolveDevtoolsManifestPath(targetDirectory: string): Promise<string> {
  const targetRoot = resolve(targetDirectory);
  const targetManifestPath = join(targetRoot, 'package.json');
  const targetManifest: unknown = JSON.parse(await readFile(targetManifestPath, 'utf8'));
  assertRecord(targetManifest, 'Target package manifest');
  if (targetManifest.name === DEVTOOLS_PACKAGE_NAME) {
    return targetManifestPath;
  }

  const installedManifestPath = join(
    targetRoot,
    'node_modules',
    '@ankhorage',
    'devtools',
    'package.json',
  );
  try {
    await readFile(installedManifestPath, 'utf8');
    return installedManifestPath;
  } catch (error) {
    throw new Error(
      'zora-designer screen analysis requires the target repository to have @ankhorage/devtools installed. Run the normal Devtools synchronization/install workflow and retry.',
      { cause: error },
    );
  }
}

/*** Preserve the full composed owner metadata while validating the fields required by the matcher. */
function readComponentCatalog(value: unknown): ScreenComponentMeta[] {
  assertRecord(value, 'Composed ZORA component metadata');
  return Object.values(value)
    .filter((component) => component !== undefined)
    .map((component, index) => {
      assertScreenComponentMeta(component, `ZORA component metadata[${index}]`);
      return component;
    });
}

/*** Resolve the owner-declared unresolved manifest component without hard-coding a ZORA component name. */
function resolveUnresolvedComponentName(
  components: readonly ScreenComponentMeta[],
): string | undefined {
  return components.find((component) => component.manifestPolicy?.kind === 'unresolved-element')
    ?.name;
}

/*** Parse and validate portable JSON input for one recognition operation. */
function readAnalyzeScreenInput(value: unknown, targetDirectory: string): AnalyzeScreenInput {
  assertRecord(value, 'Screen analysis input');
  assertNonEmptyString(value.image, 'image');
  assertRecord(value.screen, 'screen');
  assertNonEmptyString(value.screen.id, 'screen.id');
  assertNonEmptyString(value.screen.name, 'screen.name');
  assertOptionalString(value.screen.title, 'screen.title');
  assertOptionalString(value.screen.description, 'screen.description');
  const minConfidence = readMinConfidence(value.minConfidence);
  const ocr = readOcrOptions(value.ocr, targetDirectory);

  return {
    image: value.image,
    screen: {
      id: value.screen.id,
      name: value.screen.name,
      ...(value.screen.title === undefined ? {} : { title: value.screen.title }),
      ...(value.screen.description === undefined ? {} : { description: value.screen.description }),
    },
    ...(minConfidence === undefined ? {} : { minConfidence }),
    ...(ocr === undefined ? {} : { ocr }),
  };
}

/*** Read one optional confidence threshold constrained to the matcher interval. */
function readMinConfidence(value: unknown): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error('minConfidence must be a finite number from 0 through 1.');
  }
  return value;
}

/*** Read optional local OCR configuration; enabling OCR requires offline trained data via `langPath`. */
function readOcrOptions(value: unknown, targetDirectory: string): AnalyzeScreenInput['ocr'] {
  if (value === undefined) return undefined;
  assertRecord(value, 'ocr');
  assertOptionalString(value.language, 'ocr.language');
  assertNonEmptyString(value.langPath, 'ocr.langPath');
  return {
    langPath: resolve(targetDirectory, value.langPath),
    ...(value.language === undefined ? {} : { lang: value.language }),
  };
}

/*** Narrow the released Image root export to the recognition primitives used by the skill. */
function assertImageRecognitionApi(value: unknown): asserts value is ImageRecognitionApi {
  assertRecord(value, IMAGE_PACKAGE_NAME);
  const required = {
    attachOcrObservations: value.attachOcrObservations,
    createVisualGraph: value.createVisualGraph,
    detectContourRegionsAsync: value.detectContourRegionsAsync,
    normalizeImageRgbaAsync: value.normalizeImageRgbaAsync,
    recognizeTextAsync: value.recognizeTextAsync,
    recoverRegionOcrObservationsAsync: value.recoverRegionOcrObservationsAsync,
  };
  Object.entries(required).forEach(([name, primitive]) => {
    if (typeof primitive !== 'function') {
      throw new Error(`${IMAGE_PACKAGE_NAME} must export ${name}.`);
    }
  });
}

/*** Require an optional non-empty string when present. */
function assertOptionalString(value: unknown, label: string): asserts value is string | undefined {
  if (value !== undefined) assertNonEmptyString(value, label);
}

/*** Run the portable recognition command when executed directly. */
async function main(): Promise<void> {
  const [inputPath] = process.argv.slice(2);
  if (!inputPath) {
    throw new Error('Usage: analyze-screen.ts <screen-analysis-input.json>');
  }
  const input: unknown = JSON.parse(await readFile(inputPath, 'utf8'));
  console.log(JSON.stringify(await analyzeScreenAsync(input), null, 2));
}

runSkillCli(import.meta.url, main);
