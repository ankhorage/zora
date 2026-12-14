import { strict as assert } from 'node:assert';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { runCommand } from './runCommand';

/*** Pack one package candidate and return its only tarball path. */
export function packSingleTarball(
  packageDirectory: string,
  packageSourceDirectory: string,
  npmCacheDirectory: string,
): string {
  runCommand(
    ['npm', 'pack', '--ignore-scripts', '--silent', '--pack-destination', packageDirectory],
    packageSourceDirectory,
    { npm_config_cache: npmCacheDirectory },
  );
  const tarballs = readdirSync(packageDirectory).filter((name) => name.endsWith('.tgz'));
  assert.equal(tarballs.length, 1, 'Expected exactly one packed ZORA tarball.');
  const tarball = tarballs[0];
  if (tarball === undefined) throw new Error('Expected exactly one packed ZORA tarball.');
  return join(packageDirectory, tarball);
}
