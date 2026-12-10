import { readFile } from 'node:fs/promises';

import { expect, test } from 'bun:test';

test('declares the React versions supported by the web artifact boundary', async () => {
  const packageJson = (await Bun.file('package.json').json()) as {
    readonly peerDependencies: Readonly<Record<string, string>>;
  };
  const webBuild = await readFile(
    new URL('../scripts/web-artifacts/buildWebArtifact.ts', import.meta.url),
    'utf8',
  );

  expect(Bun.semver.satisfies('19.2.3', packageJson.peerDependencies.react)).toBe(false);
  expect(Bun.semver.satisfies('19.3.1', packageJson.peerDependencies.react)).toBe(true);
  expect(webBuild).toContain("external: ['react', 'react/*', 'react-dom', 'react-dom/*'");
});
