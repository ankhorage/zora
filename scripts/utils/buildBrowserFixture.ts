import { assert } from './assert';

/*** Build one browser fixture and preserve its compiler diagnostics at the owning script boundary. */
export async function buildBrowserFixtureAsync(
  entrypoint: string,
  outdir: string,
  naming: string,
  plugins: Bun.BunPlugin[] = [],
): Promise<void> {
  const build = await Bun.build({
    entrypoints: [entrypoint],
    format: 'esm',
    naming,
    outdir,
    plugins,
    target: 'browser',
  });
  assert(build.success, build.logs.map(({ message }) => message).join('\n'));
}
