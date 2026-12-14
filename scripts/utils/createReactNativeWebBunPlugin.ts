import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

/*** Create the Bun resolver plugin required for React Native Web and SVG browser bundles. */
export function createReactNativeWebBunPlugin(
  reactNativeWebEntry: string,
  reactNativeSvgWebEntry: string,
): Bun.BunPlugin {
  return {
    name: 'react-native-web',
    setup(build) {
      build.onResolve({ filter: /^react-native$/ }, () => ({ path: reactNativeWebEntry }));
      build.onResolve({ filter: /^react-native-svg$/ }, () => ({ path: reactNativeSvgWebEntry }));
      build.onResolve({ filter: /^\.\// }, (args) => {
        const webPath = resolve(args.resolveDir, `${args.path}.web.js`);
        return args.resolveDir.includes('react-native-svg/lib/module') && existsSync(webPath)
          ? { path: webPath }
          : undefined;
      });
    },
  };
}
