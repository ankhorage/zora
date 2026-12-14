import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

import { SEMVER_PATTERNS } from '@ankhorage/utility/semver';

const ROOT = process.cwd();
const EXPO_EXAMPLE_DIRS = [
  'examples/expo-showcase',
  'examples/food_drink/restaurant',
  'examples/shopping_commerce/marketplace',
  'examples/shopping_commerce/storefront',
  'examples/social_community/community-feed',
  'examples/social_community/photo-social',
  'examples/social_community/private-messaging',
  'examples/social_community/visual-discovery',
] as const;
const ROUTER_EXAMPLE_DIRS = EXPO_EXAMPLE_DIRS.filter(
  (directory) => directory !== 'examples/expo-showcase',
);
const ZORA_PROVIDER_HOSTS = [
  ['examples/basic-app', 'App.tsx'],
  ['examples/expo-showcase', 'App.tsx'],
  ...ROUTER_EXAMPLE_DIRS.map((directory) => [directory, 'app', '_layout.tsx'] as const),
] as const;
const RNVI_PLUGINS = [
  '@react-native-vector-icons/fontawesome',
  '@react-native-vector-icons/fontawesome5',
  '@react-native-vector-icons/fontawesome6',
  '@react-native-vector-icons/ionicons',
] as const;
const EXPO_58_GRID_WORKSPACES_CONTRACT = {
  expo: '58.1.3',
  metroConfig: '0.88.2',
  typesReact: '~19.3.3',
} as const;
// Mirrors EXPO_PLATFORM from the published @ankhorage/expo-runtime@9.0.5 (Expo SDK 58).
const EXPO_58_SCAFFOLD_CONTRACT = {
  expo: '58.1.3',
  expoAsset: '~58.0.21',
  expoAudio: '~58.0.12',
  expoConstants: '~58.0.16',
  expoDocumentPicker: '~58.0.5',
  expoFont: '~58.0.12',
  expoImagePicker: '~58.0.10',
  expoLinking: '~58.0.17',
  expoRouter: '~58.1.0',
  expoStatusBar: '~58.0.6',
  expoVideo: '~58.0.14',
  navigator: '^3.9.12',
  react: '19.3.0',
  reactNative: '0.88.2',
  reactNativeGestureHandler: '~3.3.0',
  reactNativeReanimated: '4.7.1',
  reactNativeSafeArea: '~5.11.1',
  reactNativeScreens: '~4.31.0',
  reactNativeSvg: '~15.16.2',
  reactNativeVectorIcons: '^13.1.4',
  reactNativeWeb: '~0.21.4',
  reactNativeWorklets: '0.13.0',
  typescript: '~6.0.3',
  typesReact: '~19.3.3',
} as const;
// Native modules ZORA accepts at Expo 57 or 58; active examples pin the Expo 58 platform version.
const EXPO_58_NATIVE_MODULES = {
  'expo-asset': '~58.0.21',
  'expo-audio': '~58.0.12',
  'expo-constants': '~58.0.16',
  'expo-document-picker': '~58.0.5',
  'expo-image-picker': '~58.0.10',
  'expo-video': '~58.0.14',
} as const;
const EXPO_58_LOCKED_EXAMPLE_DIRS = [
  'examples/basic-app',
  'examples/expo-showcase',
  'examples/grid-workspaces',
] as const;
const ACTIVE_RENOVATE_MANIFESTS = [
  'package.json',
  'examples/basic-app/package.json',
  'examples/expo-showcase/package.json',
  'examples/game-presentation/package.json',
  'examples/grid-workspaces/package.json',
] as const;
const GRID_WORKSPACES_MANIFEST = 'examples/grid-workspaces/package.json';

function readRenovatePackageRule(packageName: string): string {
  const renovateSource = readFileSync(join(ROOT, 'renovate.json5'), 'utf8');
  const packageMatcher = `matchPackageNames: ['${packageName}'],`;
  const ruleStart = renovateSource.lastIndexOf('    {', renovateSource.indexOf(packageMatcher));
  const ruleEnd = renovateSource.indexOf('\n    },', renovateSource.indexOf(packageMatcher));

  if (ruleStart === -1 || ruleEnd === -1) {
    throw new Error(`Expected a Renovate rule for ${packageName}.`);
  }

  return renovateSource.slice(ruleStart, ruleEnd);
}

function readJson(path: string): Record<string, unknown> {
  const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`Expected an object in ${path}.`);
  }
  return value as Record<string, unknown>;
}

function readRecord(record: Record<string, unknown>, key: string): Record<string, unknown> {
  const value = Reflect.get(record, key);
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`Expected ${key} to be an object.`);
  }
  return value as Record<string, unknown>;
}

function readValue(record: Record<string, unknown>, key: string): unknown {
  return Reflect.get(record, key);
}

function readExamplePackage(directory: string): Record<string, unknown> {
  return readJson(join(ROOT, directory, 'package.json'));
}

describe('portable ZORA package boundary', () => {
  test('uses the expected dependency range styles without Expo runtime peers', () => {
    const packageJson = readJson(join(ROOT, 'package.json'));
    const dependencies = readRecord(packageJson, 'dependencies');
    const peers = readRecord(packageJson, 'peerDependencies');
    const development = readRecord(packageJson, 'devDependencies');

    expect(readValue(dependencies, '@ankhorage/surface')).toMatch(SEMVER_PATTERNS.caret);
    expect(readValue(dependencies, '@ankhorage/contracts')).toMatch(SEMVER_PATTERNS.caret);
    expect(peers.react).toBe('19.3');
    expect(development.react).toBe('19.3.0');
    expect(readValue(peers, 'react-native')).toBe('0.86.x || 0.88.x');
    expect(readValue(peers, 'react-native-svg')).toBe('15.15.4 || 15.16.0 || 15.16.1 || 15.16.2');
    expect(readValue(development, 'react-native-svg')).toMatch(SEMVER_PATTERNS.exact);
    expect(readValue(peers, 'react-native-web')).toMatch(SEMVER_PATTERNS.tilde);
    expect(readValue(peers, 'react-native-gesture-handler')).toBe('~2.32.0 || ~3.3.0 || ~3.5.0');
    expect(readValue(peers, 'react-native-reanimated')).toBe('4.5.1 || 4.7.1 || 4.8');
    expect(readValue(peers, 'react-native-worklets')).toBe('0.10.1 || 0.13.0 || 0.14');
    expect(development.typescript).toMatch(SEMVER_PATTERNS.tilde);

    for (const expoPackage of ['@expo/vector-icons', 'expo-font', 'expo-linear-gradient']) {
      expect(readValue(peers, expoPackage)).toBeUndefined();
      expect(readValue(development, expoPackage)).toBeUndefined();
    }
  });

  test('contains no Expo runtime import or direct React Native layout API', () => {
    const runtimeSource = readFileSync(
      join(ROOT, 'src', 'features', 'gradient', 'adapters', 'inbound', 'Gradient.tsx'),
      'utf8',
    );
    const shellSource = readFileSync(
      join(ROOT, 'src', 'features', 'layout', 'adapters', 'inbound', 'AppShell.tsx'),
      'utf8',
    );

    expect(runtimeSource).not.toContain("from 'expo");
    expect(shellSource).not.toContain("from 'react-native'");
    expect(shellSource).not.toContain('absoluteFillObject');
    expect(shellSource).toContain('pointerEvents="box-none"');
  });
});

describe('Expo example boundary', () => {
  test('uses Renovate-safe dependency range styles across every Expo example', () => {
    const expoVersions = new Set<string>();

    for (const directory of EXPO_EXAMPLE_DIRS) {
      const packageJson = readExamplePackage(directory);
      const dependencies = readRecord(packageJson, 'dependencies');
      const development = readRecord(packageJson, 'devDependencies');
      const expoVersion = readValue(dependencies, 'expo');

      expect(readValue(dependencies, '@ankhorage/zora')).toMatch(SEMVER_PATTERNS.caret);
      expect(expoVersion).toMatch(SEMVER_PATTERNS.exact);
      expect(dependencies.react).toMatch(SEMVER_PATTERNS.exact);
      expect(readValue(dependencies, 'react-native')).toMatch(SEMVER_PATTERNS.exact);
      expect(readValue(dependencies, 'react-native-gesture-handler')).toMatch(
        SEMVER_PATTERNS.tilde,
      );
      expect(readValue(dependencies, 'react-native-reanimated')).toMatch(SEMVER_PATTERNS.exact);
      expect(readValue(dependencies, 'react-native-worklets')).toMatch(SEMVER_PATTERNS.exact);
      expect(readValue(dependencies, 'react-native-web')).toMatch(SEMVER_PATTERNS.tilde);
      expect(development.typescript).toMatch(SEMVER_PATTERNS.tilde);
      expect(readValue(dependencies, '@expo/vector-icons')).toBeUndefined();

      if (directory === 'examples/expo-showcase') {
        expect(expoVersion).toMatch(/^58\./u);
      } else if (typeof expoVersion === 'string') {
        expect(expoVersion).toMatch(/^57\./u);
        expoVersions.add(expoVersion);
      }
    }

    // The committed generated examples stay on their coherent published-ZORA Expo 57 set.
    expect(expoVersions.size).toBe(1);
    const scaffoldSource = readFileSync(
      join(ROOT, 'scripts', 'scaffold-zora-example-app.ts'),
      'utf8',
    );
    const scaffoldBlock = /const EXPO_58_SCAFFOLD_VERSIONS = \{([^}]*)\} as const;/u.exec(
      scaffoldSource,
    )?.[1];
    expect(scaffoldBlock).toBeDefined();
    const scaffoldVersions: Record<string, string | undefined> = {};
    for (const match of (scaffoldBlock ?? '').matchAll(/(\w+): '([^']+)',/gu)) {
      const [, key, value] = match;
      scaffoldVersions[key ?? ''] = value;
    }
    expect(scaffoldVersions).toEqual(EXPO_58_SCAFFOLD_CONTRACT);
    expect(scaffoldSource).not.toContain('EXPO_57_SCAFFOLD_VERSIONS');
    expect(scaffoldSource).toContain("from 'expo-router/unstable-native-tabs'");
    expect(scaffoldSource).toContain('<GestureHandlerRootView style={{ flex: 1 }}>');
    expect(scaffoldSource).not.toContain('ZoraTabBar');
  });

  test('pins Grid Workspaces native tooling to the Expo 58 React Native contract', () => {
    const packageJson = readExamplePackage('examples/grid-workspaces');
    const dependencies = readRecord(packageJson, 'dependencies');
    const development = readRecord(packageJson, 'devDependencies');

    expect(dependencies.expo).toBe(EXPO_58_GRID_WORKSPACES_CONTRACT.expo);
    expect(dependencies['@ankhorage/zora']).toMatch(SEMVER_PATTERNS.exact);
    expect(dependencies['@react-native/metro-config']).toBe(
      EXPO_58_GRID_WORKSPACES_CONTRACT.metroConfig,
    );
    expect(development['@types/react']).toBe(EXPO_58_GRID_WORKSPACES_CONTRACT.typesReact);
  });

  test('limits Grid Workspaces native-tooling Renovate constraints to its manifest', () => {
    const packageJson = readJson(join(ROOT, 'package.json'));
    const development = readRecord(packageJson, 'devDependencies');

    for (const [packageName, allowedVersion] of [
      ['@react-native/metro-config', EXPO_58_GRID_WORKSPACES_CONTRACT.metroConfig],
      ['@types/react', EXPO_58_GRID_WORKSPACES_CONTRACT.typesReact],
    ]) {
      const renovateRule = readRenovatePackageRule(packageName);

      expect(renovateRule).toContain(`matchFileNames: ['${GRID_WORKSPACES_MANIFEST}'],`);
      expect(renovateRule).toContain(`allowedVersions: '${allowedVersion}',`);
    }

    expect(development['@types/react']).not.toBe(EXPO_58_GRID_WORKSPACES_CONTRACT.typesReact);
  });

  test('scopes Expo 58 Renovate baseline rules to the active manifests', () => {
    const renovateSource = readFileSync(join(ROOT, 'renovate.json5'), 'utf8');
    const rules = renovateSource.split('\n    {\n').slice(1);
    const baselineRules = rules.filter((rule) => rule.includes('allowedVersions:'));
    const activeMatcher = `matchFileNames: [${ACTIVE_RENOVATE_MANIFESTS.map(
      (manifest) => `\n        '${manifest}',`,
    ).join('')}\n      ],`;

    expect(baselineRules.length).toBeGreaterThan(0);

    for (const rule of baselineRules) {
      const gridOnly = rule.includes(`matchFileNames: ['${GRID_WORKSPACES_MANIFEST}'],`);
      expect(gridOnly || rule.includes(activeMatcher)).toBe(true);
    }

    for (const legacy of ['food_drink/restaurant', 'shopping_commerce', 'social_community']) {
      expect(renovateSource).not.toContain(`examples/${legacy}`);
    }
  });

  test('pins Expo 58 native modules and locks no Expo 57 resolutions in active examples', () => {
    for (const directory of EXPO_58_LOCKED_EXAMPLE_DIRS) {
      const dependencies = readRecord(readExamplePackage(directory), 'dependencies');
      const lockfile = readFileSync(join(ROOT, directory, 'bun.lock'), 'utf8');

      for (const [name, version] of Object.entries(EXPO_58_NATIVE_MODULES)) {
        expect(readValue(dependencies, name)).toBe(version);
      }

      expect(lockfile).not.toMatch(/"(?:expo-[a-z-]+|@expo\/[a-z-]+)@57\./);
    }
  });

  test('pins Expo 58 native modules in game-presentation without introducing a lockfile', () => {
    const dependencies = readRecord(
      readExamplePackage('examples/game-presentation'),
      'dependencies',
    );

    for (const [name, version] of Object.entries(EXPO_58_NATIVE_MODULES)) {
      expect(readValue(dependencies, name)).toBe(version);
    }

    expect(existsSync(join(ROOT, 'examples', 'game-presentation', 'bun.lock'))).toBe(false);
  });

  test('scaffolds the Expo 58 native module pins into new example manifests', () => {
    const scaffoldSource = readFileSync(
      join(ROOT, 'scripts', 'scaffold-zora-example-app.ts'),
      'utf8',
    );
    const scaffoldKeys = {
      'expo-asset': 'expoAsset',
      'expo-audio': 'expoAudio',
      'expo-constants': 'expoConstants',
      'expo-document-picker': 'expoDocumentPicker',
      'expo-image-picker': 'expoImagePicker',
      'expo-video': 'expoVideo',
    } as const;

    for (const [name, key] of Object.entries(scaffoldKeys)) {
      expect(scaffoldSource).toContain(
        `"${name}": \${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.${key})},`,
      );
    }
  });

  test('uses Navigator native tabs in every router example', () => {
    for (const directory of ROUTER_EXAMPLE_DIRS) {
      const packageJson = readExamplePackage(directory);
      const dependencies = readRecord(packageJson, 'dependencies');
      const layoutSource = readFileSync(
        join(ROOT, directory, 'app', '(tabs)', '_layout.tsx'),
        'utf8',
      );

      expect(readValue(dependencies, '@ankhorage/navigator')).toMatch(SEMVER_PATTERNS.caret);
      expect(layoutSource).toContain("from '@ankhorage/navigator/tabs/native-icons'");
      expect(layoutSource).toContain("from 'expo-router/unstable-native-tabs'");
      expect(layoutSource).toContain("Platform.OS === 'web'");
      expect(layoutSource).toContain('Promise.resolve(null)');
      expect(layoutSource).toContain('<NativeTabs>');
      expect(layoutSource).not.toContain('ZoraTabBar');
      expect(layoutSource).not.toContain('ZoraNavigationRouteMap');
    }
  });

  test('keeps GestureHandlerRootView outside ZoraProvider in every host app', () => {
    for (const sourcePath of ZORA_PROVIDER_HOSTS) {
      const [directory] = sourcePath;
      const source = readFileSync(join(ROOT, ...sourcePath), 'utf8');
      const packageJson = readExamplePackage(directory);
      const dependencies = readRecord(packageJson, 'dependencies');
      const gestureRootPosition = source.indexOf('<GestureHandlerRootView');
      const zoraProviderPosition = source.indexOf('<ZoraProvider');

      expect(readValue(dependencies, 'react-native-gesture-handler')).toMatch(
        SEMVER_PATTERNS.tilde,
      );
      expect(readValue(dependencies, 'react-native-reanimated')).toMatch(SEMVER_PATTERNS.exact);
      expect(readValue(dependencies, 'react-native-worklets')).toMatch(SEMVER_PATTERNS.exact);
      expect(source).toContain("from 'react-native-gesture-handler'");
      expect(gestureRootPosition).toBeGreaterThan(-1);
      expect(zoraProviderPosition).toBeGreaterThan(gestureRootPosition);
    }
  });

  test('registers all scoped RNVI packages in each Expo app config', () => {
    for (const directory of EXPO_EXAMPLE_DIRS) {
      const appJson = readJson(join(ROOT, directory, 'app.json'));
      const expo = readRecord(appJson, 'expo');
      const { plugins } = expo;
      expect(Array.isArray(plugins)).toBe(true);

      for (const plugin of RNVI_PLUGINS) {
        expect(plugins).toContain(plugin);
      }
    }
  });

  test('loads every icon font face exercised by Web acceptance', () => {
    const webFontSource = readFileSync(
      join(ROOT, 'examples', 'expo-showcase', 'useZoraIconFonts.web.ts'),
      'utf8',
    );

    expect(webFontSource).toContain('Ionicons.ttf');
    expect(webFontSource).toContain('FontAwesome.ttf');
    expect(webFontSource).toContain('FontAwesome5_Brands.ttf');
    expect(webFontSource).toContain('FontAwesome5_Solid.ttf');
    expect(webFontSource).toContain('FontAwesome6_Brands.ttf');
  });
});
