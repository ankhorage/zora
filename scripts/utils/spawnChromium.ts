import { join } from 'node:path';

/*** Starts Chromium with an isolated profile and a loopback-only debugging endpoint. */
export function spawnChromium(
  chromiumCommand: string,
  temporaryRoot: string,
  debugPort: number,
  additionalArgs: readonly string[] = [],
) {
  return Bun.spawn(
    [
      chromiumCommand,
      '--headless=new',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-address=127.0.0.1',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${join(temporaryRoot, `chrome-${debugPort}`)}`,
      ...additionalArgs,
      'about:blank',
    ],
    { stderr: 'pipe', stdout: 'pipe' },
  );
}
