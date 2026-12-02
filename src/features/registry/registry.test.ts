import { describe, expect, test } from 'bun:test';

import type { ZoraComponentRegistry } from '../../types/registry';

const NON_RUNTIME_COMPONENT_EXPORTS = new Set([
  'GradientRendererProvider',
  'RuntimeAuthoringOverlay',
  'SelectionProvider',
  'ToastProvider',
  'ZoraPluginCompositionError',
]);
const RUNTIME_THEME_COMPONENT_EXPORTS = ['ThemeModeToggle'] as const;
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
  const source = await Bun.file('src/readerFree.ts').text();
  const componentExports = Array.from(
    source.matchAll(
      /export\s+\{([^}]+)\}\s+from '\.\/(components\/[^']+|features\/[^']+|foundation|layout\/[^']+|patterns\/[^']+)';/g,
    ),
  )
    .flatMap((match) => match[1].split(',').map((item) => item.trim()))
    .map((item) => item.split(' as ')[0].trim())
    .filter((name) => /^[A-Z][A-Za-z0-9]+$/.test(name))
    .filter((name) => !NON_RUNTIME_COMPONENT_EXPORTS.has(name));

  return [...componentExports, 'Reader', ...RUNTIME_THEME_COMPONENT_EXPORTS].sort();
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

  test('publishes Reader-free registry and root-surface composition boundaries', async () => {
    const [baseSource, compositionSource, packageJson, readerFreeSource, readerFreeRootSource] =
      await Promise.all([
        Bun.file('src/features/registry/ZORA_BASE_COMPONENT_REGISTRY.ts').text(),
        Bun.file('src/features/registry/createZoraComponentRegistry.ts').text(),
        Bun.file('package.json').json() as Promise<{ readonly exports: Record<string, unknown> }>,
        Bun.file('src/features/registry/readerFreeRegistry.ts').text(),
        Bun.file('src/readerFree.ts').text(),
      ]);

    expect(baseSource).not.toContain("from '../reader/public'");
    expect(compositionSource).toContain('ZORA_BASE_COMPONENT_REGISTRY');
    expect(readerFreeSource).toContain('ZORA_BASE_COMPONENT_REGISTRY');
    expect(readerFreeSource).toContain('createZoraComponentRegistry');
    expect(readerFreeSource).not.toContain('ZORA_COMPONENT_REGISTRY');
    expect(readerFreeRootSource).not.toContain("from './features/reader/public'");
    expect(readerFreeRootSource).not.toContain('ZORA_COMPONENT_REGISTRY');
    expect(packageJson.exports['./registry']).toEqual({
      'react-native': './src/features/registry/readerFreeRegistry.ts',
      browser: './src/features/registry/readerFreeRegistry.ts',
      types: './dist/features/registry/readerFreeRegistry.d.ts',
      import: './dist/features/registry/readerFreeRegistry.js',
      default: './dist/features/registry/readerFreeRegistry.js',
    });
    expect(packageJson.exports['./reader-free']).toEqual({
      'react-native': './src/readerFree.ts',
      browser: './src/readerFree.ts',
      types: './dist/readerFree.d.ts',
      import: './dist/readerFree.js',
      default: './dist/readerFree.js',
    });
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

  test('keeps public authoring adapters outside the reader-free runtime catalog', async () => {
    const [authoringSource, readerFreeSource] = await Promise.all([
      Bun.file('src/authoring.ts').text(),
      Bun.file('src/readerFree.ts').text(),
    ]);

    expect(authoringSource).toContain("from './features/registry/adapters/inbound/");
    expect(readerFreeSource).not.toContain('AuthoringSelectionAdapter');
    expect(await listRuntimeRegistryEntries()).not.toContain('AuthoringSelectionAdapter');
  });
});
