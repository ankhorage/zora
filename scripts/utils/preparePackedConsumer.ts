import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { packSingleTarball } from './packSingleTarball';
import { runCommand } from './runCommand';

/*** Build and pack ZORA before preparing an isolated consumer directory. */
export function preparePackedConsumer(
  temporaryRoot: string,
  repositoryRoot: string,
  skipBuild: boolean,
): Readonly<{ consumerRoot: string; tarball: string }> {
  const packageDirectory = join(temporaryRoot, 'package');
  const consumerRoot = join(temporaryRoot, 'consumer');
  if (!skipBuild) runCommand(['bun', 'run', 'build'], repositoryRoot);
  mkdirSync(packageDirectory);
  const tarball = packSingleTarball(
    packageDirectory,
    repositoryRoot,
    join(temporaryRoot, 'npm-cache'),
  );
  mkdirSync(consumerRoot);
  return { consumerRoot, tarball };
}
