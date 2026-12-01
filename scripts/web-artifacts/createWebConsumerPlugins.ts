import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import type { BunPlugin } from 'bun';

/*** Resolve the ESM entry that browser bundlers select for the installed react-native-web package. */
function resolveReactNativeWebEntry(consumerRoot: string): string {
  const manifestPath = Bun.resolveSync('react-native-web/package.json', consumerRoot);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
    readonly main?: string;
    readonly module?: string;
  };
  return join(dirname(manifestPath), manifest.module ?? manifest.main ?? 'dist/index.js');
}

/*** Keep a packed web consumer on React Native Web for every bare `react-native` import in its graph, including externalized runtime packages whose entrypoints import it. */
export function createWebConsumerPlugins(consumerRoot: string): BunPlugin[] {
  const reactNativeWebEntry = resolveReactNativeWebEntry(consumerRoot);
  return [
    {
      name: 'zora-web-consumer-react-native',
      setup(build) {
        build.onResolve({ filter: /^react-native$/ }, () => ({ path: reactNativeWebEntry }));
      },
    },
  ];
}
