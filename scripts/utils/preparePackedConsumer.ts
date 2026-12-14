import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { runBunCommand } from '@ankhorage/utility/bun/process';
import { packSingleTarball } from '@ankhorage/utility/node/package';

/*** Build and pack ZORA before preparing an isolated consumer directory. */
export function preparePackedConsumer(
  temporaryRoot: string,
  repositoryRoot: string,
  skipBuild: boolean,
): Readonly<{ consumerRoot: string; tarball: string }> {
  const packageDirectory = join(temporaryRoot, 'package');
  const consumerRoot = join(temporaryRoot, 'consumer');
  if (!skipBuild) runBunCommand({ args: ['run', 'build'], command: 'bun', cwd: repositoryRoot });
  mkdirSync(packageDirectory);
  const tarball = packSingleTarball({
    cacheDirectory: join(temporaryRoot, 'npm-cache'),
    destinationDirectory: packageDirectory,
    sourceDirectory: repositoryRoot,
  });
  mkdirSync(consumerRoot);
  return { consumerRoot, tarball };
}
