#!/usr/bin/env bun

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const APP_CATEGORIES = [
  'books_reading',
  'business_productivity',
  'developer_tools',
  'education_learning',
  'entertainment_media',
  'finance_money',
  'food_drink',
  'games',
  'graphics_design',
  'health_fitness',
  'kids_family',
  'lifestyle',
  'medical',
  'music_audio',
  'navigation_travel',
  'news_magazines',
  'photo_video',
  'reference',
  'shopping_commerce',
  'social_community',
  'sports',
  'utilities_tools',
  'weather',
] as const;

type AppCategory = (typeof APP_CATEGORIES)[number];

// Package manifests cannot import @ankhorage/expo-runtime/platform. Keep this
// script-only projection aligned with its released Expo 58 contract without
// adding Expo Runtime (and its required Expo peers) to portable ZORA tooling.
const EXPO_58_SCAFFOLD_VERSIONS = {
  navigator: '^3.9.12',
  expo: '58.1.4',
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
  react: '19.3.0',
  reactNative: '0.88.2',
  reactNativeGestureHandler: '~3.3.0',
  reactNativeReanimated: '4.7.1',
  reactNativeSafeArea: '~5.11.1',
  reactNativeScreens: '~4.31.0',
  reactNativeSvg: '~15.16.2',
  reactNativeWorklets: '0.13.0',
  reactNativeWeb: '~0.21.4',
  reactNativeVectorIcons: '^13.1.4',
  typesReact: '~19.3.4',
  typescript: '~6.0.3',
} as const;

interface RouteSpec {
  readonly name: string;
  readonly label: string;
  readonly icon: string;
  readonly title: string;
  readonly description: string;
  readonly primaryCardTitle: string;
  readonly primaryCardDescription: string;
}

interface ScaffoldOptions {
  readonly category: AppCategory;
  readonly exampleId: string;
  readonly title: string;
}

const communityFeedRoutes = [
  {
    name: 'index',
    label: 'Feed',
    icon: 'newspaper-outline',
    title: 'Community feed',
    description: 'A real Expo Router tab backed by ZORA surfaces and realistic static content.',
    primaryCardTitle: 'Morning design critique',
    primaryCardDescription: 'Three new posts are ready for review across your community groups.',
  },
  {
    name: 'groups',
    label: 'Groups',
    icon: 'people-outline',
    title: 'Groups',
    description: 'Follow active spaces, upcoming events, and moderation needs.',
    primaryCardTitle: 'Design systems circle',
    primaryCardDescription: '128 members · 14 new posts · weekly critique on Friday.',
  },
  {
    name: 'messages',
    label: 'Messages',
    icon: 'chatbubble-outline',
    title: 'Messages',
    description: 'A lightweight social inbox screen for the starter app.',
    primaryCardTitle: 'Mia Chen',
    primaryCardDescription: 'Sent feedback on the onboarding flow two minutes ago.',
  },
  {
    name: 'profile',
    label: 'Profile',
    icon: 'person-outline',
    title: 'Profile',
    description: 'Profile summary, audience health, and personal activity.',
    primaryCardTitle: 'Creator profile',
    primaryCardDescription: '1.8k followers · 243 saved posts · 32 active conversations.',
  },
  {
    name: 'settings',
    label: 'Settings',
    icon: 'settings-outline',
    title: 'Settings',
    description: 'Account, privacy, notifications, and moderation preferences.',
    primaryCardTitle: 'Notification digest',
    primaryCardDescription: 'Daily highlights are enabled for followed groups and direct messages.',
  },
] as const satisfies readonly RouteSpec[];

const defaultRoutes = [
  {
    name: 'index',
    label: 'Home',
    icon: 'home-outline',
    title: 'Home',
    description: 'A real Expo Router tab backed by ZORA components.',
    primaryCardTitle: 'Welcome',
    primaryCardDescription:
      'This starter proves the app shell, routing, and ZORA provider are connected.',
  },
  {
    name: 'explore',
    label: 'Explore',
    icon: 'compass-outline',
    title: 'Explore',
    description: 'A second route for validating navigation and screen composition.',
    primaryCardTitle: 'Explore content',
    primaryCardDescription:
      'Replace this card with realistic content for the selected app archetype.',
  },
  {
    name: 'profile',
    label: 'Profile',
    icon: 'person-outline',
    title: 'Profile',
    description: 'A simple profile route for the scaffolded app.',
    primaryCardTitle: 'Profile summary',
    primaryCardDescription: 'Use this route to model account and user-specific content.',
  },
] as const satisfies readonly RouteSpec[];

const routePresets: Readonly<Record<string, readonly RouteSpec[]>> = {
  'community-feed': communityFeedRoutes,
};

function printUsage(): never {
  console.error(
    [
      'Usage:',
      '  bun run scripts/scaffold-zora-example-app.ts <app-category>/<example-id> "Example Title"',
      '',
      'Examples:',
      '  bun run scripts/scaffold-zora-example-app.ts social_community/community-feed "Community Feed"',
      '  bun run scripts/scaffold-zora-example-app.ts shopping_commerce/marketplace "Marketplace"',
      '',
      'The generated app installs @ankhorage/zora from npm so it behaves like a real consumer app.',
      'Do not point the example dependency at the repository root; Metro will recursively crawl the repo.',
    ].join('\n'),
  );
  process.exit(1);
}

function isAppCategory(value: string): value is AppCategory {
  return APP_CATEGORIES.some((category) => category === value);
}

function isExampleId(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function parseArgs(argv: readonly string[]): ScaffoldOptions {
  const target = argv[0];
  const title = argv[1];

  if (!target || !title) {
    printUsage();
  }

  const [category, exampleId, unexpected] = target.split('/');

  if (!category || !exampleId || unexpected) {
    throw new Error('Target must use the form <app-category>/<example-id>.');
  }

  if (!isAppCategory(category)) {
    throw new Error(`Unknown app category "${category}".`);
  }

  if (!isExampleId(exampleId)) {
    throw new Error('Example id must be lowercase kebab-case.');
  }

  return {
    category,
    exampleId,
    title,
  };
}

function run(command: string, args: readonly string[], cwd: string): void {
  const result = spawnSync(command, [...args], {
    cwd,
    stdio: 'inherit',
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(' ')} failed with status ${result.status ?? 'unknown'}.`,
    );
  }
}

function writeTextFile(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${content.trim()}\n`);
}

function getRoutes(exampleId: string): readonly RouteSpec[] {
  return routePresets[exampleId] ?? defaultRoutes;
}

function createNativeTabTriggersSource(routes: readonly RouteSpec[]): string {
  return routes
    .map(
      (route) =>
        `      <NativeTabs.Trigger name=${JSON.stringify(route.name)}>
        <NativeTabs.Trigger.Label>${route.label}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={
            <NativeTabs.Trigger.VectorIcon
              family={NativeIoniconsFamily}
              name=${JSON.stringify(route.icon)}
            />
          }
        />
      </NativeTabs.Trigger>`,
    )
    .join('\n');
}

function createScreenSource(route: RouteSpec): string {
  return `import { AppBar, Badge, Button, Card, Screen, ScreenSection, Text } from '@ankhorage/zora';

export default function ${route.name === 'index' ? 'Index' : toPascalCase(route.name)}Screen() {
  return (
    <>
      <AppBar title=${JSON.stringify(route.title)} subtitle=${JSON.stringify(route.description)} />
      <Screen>
        <ScreenSection
          title="Highlights"
          description="This screen uses real Expo Router navigation and ZORA-only UI."
        >
          <Card
            title=${JSON.stringify(route.primaryCardTitle)}
            description=${JSON.stringify(route.primaryCardDescription)}
            actions={<Badge color="success">Live route</Badge>}
          >
            <Text emphasis="muted">
              Replace this starter content with realistic static data for the selected app archetype.
            </Text>
          </Card>
          <Card
            title="Next useful action"
            description="The scaffold keeps layout decisions inside ZORA components instead of local styles."
            actions={<Button>Continue</Button>}
            tone="subtle"
          />
        </ScreenSection>
      </Screen>
    </>
  );
}
`;
}

function toPascalCase(value: string): string {
  return value
    .split('-')
    .map((segment) => `${segment.charAt(0).toUpperCase()}${segment.slice(1)}`)
    .join('');
}

function createPackageName(options: ScaffoldOptions): string {
  return `zora-example-${options.category.replaceAll('_', '-')}-${options.exampleId}`;
}

function createAppFiles(options: ScaffoldOptions, targetDir: string, zoraVersion: string): void {
  const routes = getRoutes(options.exampleId);
  const appDir = join(targetDir, 'app');

  rmSync(appDir, { recursive: true, force: true });

  writeTextFile(
    join(targetDir, 'app.json'),
    `{
  "expo": {
    "name": ${JSON.stringify(options.title)},
    "slug": ${JSON.stringify(options.exampleId)},
    "scheme": ${JSON.stringify(options.exampleId)},
    "version": "1.0.0",
    "orientation": "portrait",
    "platforms": ["ios", "android", "web"],
    "web": {
      "bundler": "metro",
      "output": "static"
    },
    "experiments": {
      "reactCompiler": true,
      "typedRoutes": true
    },
    "plugins": [
      "expo-router",
      "@react-native-vector-icons/fontawesome",
      "@react-native-vector-icons/fontawesome5",
      "@react-native-vector-icons/fontawesome6",
      "@react-native-vector-icons/ionicons"
    ]
  }
}`,
  );

  writeTextFile(
    join(targetDir, 'package.json'),
    `{
  "name": ${JSON.stringify(createPackageName(options))},
  "version": "1.0.0",
  "private": true,
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "ios": "expo run:ios",
    "web": "expo start --web",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@ankhorage/navigator": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.navigator)},
    "@ankhorage/zora": ${JSON.stringify(`^${zoraVersion}`)},
    "@react-native-vector-icons/fontawesome": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeVectorIcons)},
    "@react-native-vector-icons/fontawesome5": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeVectorIcons)},
    "@react-native-vector-icons/fontawesome6": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeVectorIcons)},
    "@react-native-vector-icons/ionicons": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeVectorIcons)},
    "expo": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expo)},
    "expo-asset": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoAsset)},
    "expo-audio": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoAudio)},
    "expo-constants": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoConstants)},
    "expo-document-picker": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoDocumentPicker)},
    "expo-font": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoFont)},
    "expo-image-picker": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoImagePicker)},
    "expo-linking": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoLinking)},
    "expo-router": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoRouter)},
    "expo-status-bar": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoStatusBar)},
    "expo-video": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.expoVideo)},
    "react": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.react)},
    "react-dom": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.react)},
    "react-native": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNative)},
    "react-native-gesture-handler": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeGestureHandler)},
    "react-native-reanimated": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeReanimated)},
    "react-native-safe-area-context": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeSafeArea)},
    "react-native-screens": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeScreens)},
    "react-native-svg": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeSvg)},
    "react-native-worklets": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeWorklets)},
    "react-native-web": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.reactNativeWeb)}
  },
  "devDependencies": {
    "@types/react": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.typesReact)},
    "typescript": ${JSON.stringify(EXPO_58_SCAFFOLD_VERSIONS.typescript)}
  }
}`,
  );

  writeTextFile(
    join(targetDir, 'tsconfig.json'),
    `{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true
  }
}`,
  );

  writeTextFile(join(targetDir, 'expo-env.d.ts'), `/// <reference types="expo/types" />`);

  writeTextFile(
    join(targetDir, 'types', 'assets.d.ts'),
    `declare module '*.ttf' {
  const source: number;
  export default source;
}`,
  );

  writeTextFile(
    join(targetDir, 'src', 'hooks', 'use-zora-icon-fonts.ts'),
    `export function useZoraIconFonts(): boolean {
  return true;
}`,
  );

  writeTextFile(
    join(targetDir, 'src', 'hooks', 'use-zora-icon-fonts.web.ts'),
    `import fontAwesome from '@react-native-vector-icons/fontawesome/fonts/FontAwesome.ttf';
import fontAwesome5Brands from '@react-native-vector-icons/fontawesome5/fonts/FontAwesome5_Brands.ttf';
import fontAwesome5Solid from '@react-native-vector-icons/fontawesome5/fonts/FontAwesome5_Solid.ttf';
import fontAwesome6Brands from '@react-native-vector-icons/fontawesome6/fonts/FontAwesome6_Brands.ttf';
import ionicons from '@react-native-vector-icons/ionicons/fonts/Ionicons.ttf';
import { useFonts } from 'expo-font';

const ZORA_ICON_FONTS = {
  FontAwesome: fontAwesome,
  'FontAwesome5Brands-Regular': fontAwesome5Brands,
  'FontAwesome5Free-Solid': fontAwesome5Solid,
  'FontAwesome6Brands-Regular': fontAwesome6Brands,
  Ionicons: ionicons,
} as const;

export function useZoraIconFonts(): boolean {
  const [loaded, error] = useFonts(ZORA_ICON_FONTS);
  if (error) throw error;
  return loaded;
}`,
  );

  writeTextFile(
    join(appDir, '_layout.tsx'),
    `import { ZoraProvider } from '@ankhorage/zora';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useZoraIconFonts } from '../src/hooks/use-zora-icon-fonts';

export default function RootLayout() {
  const iconFontsLoaded = useZoraIconFonts();

  if (!iconFontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ZoraProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </ZoraProvider>
    </GestureHandlerRootView>
  );
}`,
  );

  writeTextFile(
    join(appDir, '(tabs)', '_layout.tsx'),
    `import { NativeIoniconsFamily as NativeIoniconsFamilyRuntime } from '@ankhorage/navigator/tabs/native-icons';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';

const NativeIoniconsFamily =
  Platform.OS === 'web'
    ? { getImageSource: () => Promise.resolve(null) }
    : NativeIoniconsFamilyRuntime;

export const unstable_settings = { initialRouteName: 'index' };

export default function TabLayout() {
  return (
    <NativeTabs>
${createNativeTabTriggersSource(routes)}
    </NativeTabs>
  );
}`,
  );

  for (const route of routes) {
    writeTextFile(join(appDir, '(tabs)', `${route.name}.tsx`), createScreenSource(route));
  }

  writeTextFile(
    join(targetDir, 'README.md'),
    `# ${options.title}

Real Expo Router + React Native Web example app for ZORA.

## Run

\`\`\`bash
bun install
bunx expo start
\`\`\`

## Notes

- Uses real Expo Router route files and Navigator-backed native tabs.
- Uses ZORA public exports for UI.
- Does not use \`StyleSheet\` or direct Surface imports.
- Installs the published \`@ankhorage/zora\` package.
- Owns \`GestureHandlerRootView\` at the Expo host root, outside \`ZoraProvider\`.
- Registers the four scoped RNVI packages for native development builds.
- Loads the icon font faces used by ZORA on Web through an app-owned Expo Font hook.
- Rebuild the Android/iOS development client after changing RNVI packages or plugins.
`,
  );
}

function scaffold(options: ScaffoldOptions): void {
  const repoRoot = process.cwd();
  const targetDir = resolve(repoRoot, 'examples', options.category, options.exampleId);
  const packageManifest = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8')) as {
    version?: unknown;
  };

  if (typeof packageManifest.version !== 'string') {
    throw new Error('Expected the ZORA package manifest to declare a version.');
  }

  if (existsSync(targetDir)) {
    throw new Error(`Target already exists: ${targetDir}`);
  }

  mkdirSync(dirname(targetDir), { recursive: true });

  run('bunx', ['create-expo-app@4.0.0', targetDir, '--template', 'default', '--yes'], repoRoot);
  createAppFiles(options, targetDir, packageManifest.version);
  run('bun', ['install'], targetDir);

  console.log(`Created ${targetDir}`);
}

scaffold(parseArgs(process.argv.slice(2)));
