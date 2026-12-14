import { describe, expect, test } from 'bun:test';

import type { ZoraComponentRegistry } from '../../types/registry';

const NON_RUNTIME_COMPONENT_EXPORTS = new Set([
  'GradientRendererProvider',
  'RuntimeAuthoringOverlay',
  'SelectionProvider',
  'ToastProvider',
  'ZoraPluginCompositionError',
]);
const REGISTRY_SNAPSHOT_PREFIX = 'ZORA_REGISTRY_SNAPSHOT:';

let registryEntriesPromise: Promise<readonly string[]> | undefined;

async function listRuntimeRegistryEntries(): Promise<readonly string[]> {
  registryEntriesPromise ??= (async () => {
    const subprocess = Bun.spawn({
      cmd: [process.execPath, 'test', 'test-fixtures/registrySnapshot.test.ts'],
      stdout: 'pipe',
      stderr: 'pipe',
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(subprocess.stdout).text(),
      new Response(subprocess.stderr).text(),
      subprocess.exited,
    ]);

    if (exitCode !== 0) {
      throw new Error(`Failed to inspect ZORA_COMPONENT_REGISTRY:\n${stdout}\n${stderr}`);
    }

    const output = `${stdout}\n${stderr}`;
    const escapedPrefix = REGISTRY_SNAPSHOT_PREFIX.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const snapshotJson = new RegExp(`${escapedPrefix}(\\[[^\\r\\n]*\\])`).exec(output)?.[1];

    if (!snapshotJson) {
      throw new Error('Registry snapshot subprocess did not emit a registry snapshot.');
    }

    const parsed: unknown = JSON.parse(snapshotJson);
    if (
      !Array.isArray(parsed) ||
      !parsed.every((entry): entry is string => typeof entry === 'string')
    ) {
      throw new Error('Registry snapshot must be a JSON array of component names.');
    }

    return parsed;
  })();

  return registryEntriesPromise;
}

async function listPublicConcreteComponentExports(): Promise<readonly string[]> {
  const source = await Bun.file('src/features/registry/ZORA_COMPONENT_REGISTRY.ts').text();
  const registrySource = source.split('const _ZORA_COMPONENT_REGISTRY = {')[1] ?? '';
  const componentExports = Array.from(registrySource.matchAll(/^\s{2}([A-Z][A-Za-z0-9]+),$/gmu))
    .map((match) => match[1])
    .filter((name) => !NON_RUNTIME_COMPONENT_EXPORTS.has(name));

  return componentExports.sort();
}

/*** Converts a feature-owned public facade path into its canonical package subpath. */
function toCanonicalComponentSubpath(featurePath: string): string {
  if (featurePath === 'theme/mode-toggle') return './theme-mode-toggle';
  return `./${featurePath.startsWith('form/') ? featurePath.slice('form/'.length) : featurePath}`;
}

describe('ZORA_COMPONENT_REGISTRY', () => {
  test('is exported from the public root API', async () => {
    const source = await Bun.file('src/index.ts').text();
    const registry: ZoraComponentRegistry = {};
    const registryEntries = await listRuntimeRegistryEntries();

    expect(registry).toEqual({});
    expect(registryEntries).toContain('Screen');
    expect(registryEntries).toContain('View');
    expect(registryEntries).toContain('AppHeader');
    expect(source).toContain("export type { ZoraComponentRegistry } from './types/registry';");
    expect(source).toContain('ZORA_COMPONENT_REGISTRY');
  });

  test('publishes selected and complete registries without a Reader-free exception', async () => {
    const [registrySource, packageJson] = await Promise.all([
      Bun.file('src/features/registry/createZoraComponentRegistry.ts').text(),
      Bun.file('package.json').json() as Promise<{ readonly exports: Record<string, unknown> }>,
    ]);

    expect(registrySource).not.toContain('ZORA_BASE_COMPONENT_REGISTRY');
    expect(registrySource).toContain('return { ...components };');
    expect(packageJson.exports['./registry']).toEqual({
      'react-native': './src/features/registry/createZoraComponentRegistry.ts',
      browser: './src/features/registry/createZoraComponentRegistry.ts',
      types: './dist/features/registry/createZoraComponentRegistry.d.ts',
      import: './dist/features/registry/createZoraComponentRegistry.js',
      default: './dist/features/registry/createZoraComponentRegistry.js',
    });
    expect(packageJson.exports['./reader-free']).toBeUndefined();
  });

  test('maps every public component facade to an explicit canonical subpath', async () => {
    const packageJson = (await Bun.file('package.json').json()) as {
      readonly exports: Readonly<Record<string, unknown>>;
    };
    const publicFacades = Array.from(new Bun.Glob('src/features/**/public.ts').scanSync(), (path) =>
      path.slice('src/features/'.length, -'/public.ts'.length),
    ).filter((path) => path !== 'graph-view' && path !== 'registry' && path !== 'theme');

    expect(packageJson.exports['./*']).toBeUndefined();
    for (const featurePath of publicFacades) {
      expect(Object.hasOwn(packageJson.exports, toCanonicalComponentSubpath(featurePath))).toBe(
        true,
      );
    }
  });

  test('covers every public concrete ZORA component export supported for runtime rendering', async () => {
    const publicComponentExports = await listPublicConcreteComponentExports();

    expect(await listRuntimeRegistryEntries()).toEqual(publicComponentExports);
  });

  test('does not register provider-only exports', async () => {
    const registryEntries = await listRuntimeRegistryEntries();

    expect(registryEntries).not.toContain('ToastProvider');
    expect(registryEntries).not.toContain('SelectionProvider');
  });

  test('keeps public authoring adapters outside the runtime catalog', async () => {
    const [authoringSource, registrySource] = await Promise.all([
      Bun.file('src/authoring.ts').text(),
      Bun.file('src/features/registry/ZORA_COMPONENT_REGISTRY.ts').text(),
    ]);

    expect(authoringSource).toContain("from './features/registry/adapters/inbound/");
    expect(registrySource).not.toContain('AuthoringSelectionAdapter');
    expect(await listRuntimeRegistryEntries()).not.toContain('AuthoringSelectionAdapter');
  });
});
