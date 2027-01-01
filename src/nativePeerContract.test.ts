import { expect, test } from 'bun:test';
import { readFile } from 'node:fs/promises';

const EXPO_58_NATIVE_PEER_VERSIONS = {
  '@react-native-vector-icons/fontawesome': '13.1.4',
  '@react-native-vector-icons/fontawesome5': '13.1.4',
  '@react-native-vector-icons/fontawesome6': '13.1.4',
  '@react-native-vector-icons/ionicons': '13.1.4',
  '@react-native-vector-icons/material-design-icons': '13.1.4',
  react: '19.3.0',
  'react-native': '0.88.2',
  'react-native-gesture-handler': '3.5.0',
  'react-native-reanimated': '4.8.0',
  'react-native-safe-area-context': '5.11.1',
  'react-native-svg': '15.16.1',
  'react-native-web': '0.21.4',
  'react-native-worklets': '0.14.0',
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

test('root-entry native imports expose only required portable peers', async () => {
  const packageJson = JSON.parse(
    await readFile(new URL('../package.json', import.meta.url), 'utf8'),
  ) as unknown;
  if (!isRecord(packageJson)) throw new Error('Expected package.json to contain an object.');

  const { peerDependencies } = packageJson;
  expect(
    isRecord(peerDependencies) && peerDependencies['@react-native-picker/picker'],
  ).toBeUndefined();
  expect(isRecord(peerDependencies) && peerDependencies['expo-linear-gradient']).toBeUndefined();
  expect(isRecord(peerDependencies) && peerDependencies['expo-font']).toBeUndefined();
  expect(isRecord(peerDependencies) && peerDependencies['@expo/vector-icons']).toBeUndefined();
});

test('declares a jointly satisfiable Expo SDK 58 native peer contract with Surface and no longer supports React 19.2.3', async () => {
  const packageJson = JSON.parse(
    await readFile(new URL('../package.json', import.meta.url), 'utf8'),
  ) as unknown;
  if (!isRecord(packageJson)) throw new Error('Expected package.json to contain an object.');

  const { dependencies, peerDependencies } = packageJson;
  if (!isRecord(dependencies) || !isRecord(peerDependencies)) {
    throw new Error('Expected package.json dependency sections to contain objects.');
  }

  const surfaceRange = dependencies['@ankhorage/surface'];
  const contractsRange = dependencies['@ankhorage/contracts'];
  const runtimeRange = dependencies['@ankhorage/runtime'];
  expect(typeof surfaceRange).toBe('string');
  expect(typeof contractsRange).toBe('string');
  expect(typeof runtimeRange).toBe('string');
  expect(Bun.semver.satisfies('31.0.0', contractsRange as string)).toBe(false);
  expect(Bun.semver.satisfies('31.17.1', contractsRange as string)).toBe(true);
  expect(Bun.semver.satisfies('6.15.9', runtimeRange as string)).toBe(true);
  expect(Bun.semver.satisfies('17.6.0', surfaceRange as string)).toBe(true);

  const surfacePackageJson = JSON.parse(
    await readFile(
      new URL('../node_modules/@ankhorage/surface/package.json', import.meta.url),
      'utf8',
    ),
  ) as unknown;
  if (
    !isRecord(surfacePackageJson) ||
    !isRecord(surfacePackageJson.peerDependencies) ||
    typeof surfacePackageJson.version !== 'string'
  ) {
    throw new Error('Expected Surface to expose peer dependencies.');
  }

  expect(Bun.semver.satisfies(surfacePackageJson.version, surfaceRange as string)).toBe(true);

  const zoraPeers = new Map(Object.entries(peerDependencies));
  const surfacePeers = new Map(Object.entries(surfacePackageJson.peerDependencies));

  // React 19.2.3 compatibility was intentionally removed: ZORA requires React 19.3 (ViewTransition).
  expect(Bun.semver.satisfies('19.2.3', zoraPeers.get('react') as string)).toBe(false);
  expect(Bun.semver.satisfies('19.3.0', zoraPeers.get('react') as string)).toBe(true);

  for (const [name, version] of Object.entries(EXPO_58_NATIVE_PEER_VERSIONS)) {
    const zoraRange = zoraPeers.get(name);
    const surfaceRange = surfacePeers.get(name);

    expect(typeof zoraRange).toBe('string');
    expect(typeof surfaceRange).toBe('string');
    expect(Bun.semver.satisfies(version, zoraRange as string)).toBe(true);
    expect(Bun.semver.satisfies(version, surfaceRange as string)).toBe(true);
  }

  const mapsRange = zoraPeers.get('expo-maps');
  expect(typeof mapsRange).toBe('string');
  expect(Bun.semver.satisfies('58.0.11', mapsRange as string)).toBe(true);
});
