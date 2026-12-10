import { access, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const safeAreaPackageRoot = dirname(require.resolve('react-native-safe-area-context/package.json'));
const safeAreaPackage = require('react-native-safe-area-context/package.json') as {
  readonly module?: string;
};
const safeAreaEntry = join(safeAreaPackageRoot, safeAreaPackage.module ?? 'lib/module/index.js');
const svgWebEntry = require.resolve('react-native-svg/lib/module/ReactNativeSVG.web.js');
const svgWebElements = require.resolve('react-native-svg/lib/module/elements.web.js');
const SURFACE_AUTHORING_CONTROLS_SPECIFIER = '@ankhorage/surface/authoring-controls';
const SURFACE_WEB_SPECIFIER = '@ankhorage/surface/web';
const SURFACE_WEB_IMPORTS = [
  '@ankhorage/surface',
  '@ankhorage/surface/bottom-sheet',
  '@ankhorage/surface/color',
  '@ankhorage/surface/theme',
];

/*** Resolve Surface's root and browser-adjacent public boundaries to its single web contract. */
function resolveSurfaceWebSpecifier(specifier: string): string | undefined {
  return specifier === SURFACE_WEB_SPECIFIER || SURFACE_WEB_IMPORTS.includes(specifier)
    ? SURFACE_WEB_SPECIFIER
    : undefined;
}

/*** Rewrite only the declared Surface browser boundaries without affecting unrelated package imports. */
export function rewriteSurfaceWebSpecifiers(source: string): string {
  return SURFACE_WEB_IMPORTS.reduce(
    (declaration, specifier) =>
      declaration
        .replaceAll(`'${specifier}'`, `'${SURFACE_WEB_SPECIFIER}'`)
        .replaceAll(`"${specifier}"`, `"${SURFACE_WEB_SPECIFIER}"`),
    source,
  );
}

/*** Create portable resolution plugins for standalone React Native Web artifacts. */
export function createWebBuildPlugins() {
  return [
    createSurfaceWebBoundaryPlugin(),
    createEmbeddedFontPlugin(),
    createExpoDeclarationImportPlugin(),
    createWebPackageAliasPlugin(),
    createWebPlatformPlugin(),
  ];
}

/*** Keep browser artifacts on Surface's published web contracts without source-module rewrites. */
function createSurfaceWebBoundaryPlugin() {
  return {
    name: 'zora-surface-web-boundary',
    setup(
      build: Parameters<
        NonNullable<Parameters<typeof Bun.build>[0]['plugins']>[number]['setup']
      >[0],
    ) {
      build.onResolve({ filter: /^@ankhorage\/surface(?:\/.+)?$/ }, (args) => {
        if (args.path === SURFACE_AUTHORING_CONTROLS_SPECIFIER) {
          return { external: true, path: SURFACE_AUTHORING_CONTROLS_SPECIFIER };
        }
        const path = resolveSurfaceWebSpecifier(args.path);
        return path === undefined ? undefined : { path, external: true };
      });
    },
  };
}

/*** Remove type-only imports erroneously emitted as runtime imports by Expo SDK 58 (#52912). */
function createExpoDeclarationImportPlugin() {
  return {
    name: 'zora-expo-declaration-imports',
    setup(
      build: Parameters<
        NonNullable<Parameters<typeof Bun.build>[0]['plugins']>[number]['setup']
      >[0],
    ) {
      build.onLoad(
        { filter: /[/\\]expo-modules-core[/\\]build[/\\]ts-declarations[/\\]global\.js$/u },
        async (args) => {
          const source = await readFile(args.path, 'utf8');
          const contents = ['EventEmitter', 'NativeModule', 'SharedObject', 'SharedRef'].reduce(
            (current, name) => current.replaceAll(`import { ${name} } from './${name}';`, ''),
            source,
          );
          return { contents, loader: 'js' as const };
        },
      );
    },
  };
}

/*** Embed TrueType fonts so generated web artifacts remain single-file and portable. */
function createEmbeddedFontPlugin() {
  return {
    name: 'zora-web-embedded-fonts',
    setup(
      build: Parameters<
        NonNullable<Parameters<typeof Bun.build>[0]['plugins']>[number]['setup']
      >[0],
    ) {
      build.onLoad({ filter: /\.ttf$/ }, async (args) => {
        const font = await readFile(args.path);
        const dataUrl = `data:font/ttf;base64,${font.toString('base64')}`;
        return {
          contents: `export default ${JSON.stringify(dataUrl)};`,
          loader: 'js' as const,
        };
      });
    },
  };
}

/*** Alias React Native to React Native Web for standalone browser artifacts. */
function createWebPackageAliasPlugin() {
  return {
    name: 'zora-web-package-aliases',
    setup(
      build: Parameters<
        NonNullable<Parameters<typeof Bun.build>[0]['plugins']>[number]['setup']
      >[0],
    ) {
      build.onResolve({ filter: /^react-native$/ }, () => ({
        external: true,
        path: 'react-native-web',
      }));
      build.onResolve({ filter: /^react-native-safe-area-context$/ }, () => ({
        path: safeAreaEntry,
      }));
      // Select the published browser implementation before native SVG modules enter the graph.
      build.onResolve({ filter: /^react-native-svg$/ }, () => ({ path: svgWebEntry }));
      build.onResolve({ filter: /^\.\/elements(?:\.js)?$/u }, (args) =>
        dirname(args.importer) === dirname(svgWebEntry) ? { path: svgWebElements } : undefined,
      );
    },
  };
}

/*** Prefer sibling .web modules throughout the standalone browser dependency graph. */
function createWebPlatformPlugin() {
  return {
    name: 'zora-web-platform-resolution',
    setup(
      build: Parameters<
        NonNullable<Parameters<typeof Bun.build>[0]['plugins']>[number]['setup']
      >[0],
    ) {
      build.onResolve({ filter: /^\./ }, async (args) => {
        const directory = args.importer === '' ? args.resolveDir : dirname(args.importer);
        const webPath = await resolveWebPlatformPath(directory, args.path);
        return webPath === undefined ? undefined : { path: webPath };
      });
      // Expo's compiled native entry may be selected before relative platform resolution.
      build.onLoad(
        {
          filter: /[/\\]expo-modules-core[/\\]build[/\\]requireNativeModule\.js$/u,
        },
        async ({ path }) => ({
          contents: await readFile(path.replace(/\.js$/u, '.web.js'), 'utf8'),
          loader: 'js' as const,
        }),
      );
    },
  };
}

/*** Resolve a convention-based web sibling for one extensionless relative import. */
async function resolveWebPlatformPath(
  resolveDirectory: string,
  specifier: string,
): Promise<string | undefined> {
  if (/\.web\.[cm]?[jt]sx?$/.test(specifier)) return undefined;

  const extension = specifier.match(/\.[cm]?[jt]sx?$/)?.[0];
  const sourceSpecifier =
    extension === undefined ? specifier : specifier.slice(0, -extension.length);
  const basePath = join(resolveDirectory, sourceSpecifier);
  const candidates =
    extension === undefined
      ? [
          `${basePath}.web.tsx`,
          `${basePath}.web.ts`,
          `${basePath}.web.jsx`,
          `${basePath}.web.js`,
          join(basePath, 'index.web.tsx'),
          join(basePath, 'index.web.ts'),
          join(basePath, 'index.web.jsx'),
          join(basePath, 'index.web.js'),
        ]
      : [`${basePath}.web${extension}`];

  for (const candidate of candidates) {
    if (await pathExists(candidate)) return candidate;
  }
  return undefined;
}

/*** Check a platform candidate without leaking filesystem errors. */
async function pathExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
