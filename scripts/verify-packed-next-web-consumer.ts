import { strict as assert } from 'node:assert';
import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

type SpinnerMeasurement = Readonly<{
  readonly animation: string;
  readonly color: string;
  readonly display: string;
  readonly height: number;
  readonly hydrated: string | null;
  readonly left: number;
  readonly role: string | null;
  readonly top: number;
  readonly width: number;
}>;

type LoadingRegionMeasurement = Readonly<{
  readonly display: string;
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
}>;

const repositoryRoot = resolve(import.meta.dir, '..');
const temporaryRoot = mkdtempSync(join(tmpdir(), 'zora-packed-next-consumer-'));
const chromiumCommand =
  process.env.CHROME_BIN ??
  (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : 'google-chrome');

/*** Run a consumer command and expose its complete failure output. */
function run(
  command: readonly string[],
  cwd: string,
  environment: Readonly<Record<string, string>> = {},
) {
  const result = Bun.spawnSync({
    cmd: [...command],
    cwd,
    env: { ...process.env, CI: '1', NEXT_TELEMETRY_DISABLED: '1', ...environment },
    stderr: 'pipe',
    stdout: 'pipe',
  });
  const output = `${result.stdout.toString()}\n${result.stderr.toString()}`;
  assert.equal(result.exitCode, 0, `${command.join(' ')} failed:\n${output}`);
}

/*** Allocate a loopback port without coupling the consumer to a fixed host port. */
function allocatePort(): number {
  const server = Bun.serve({ fetch: () => new Response(''), port: 0 });
  const { port } = server;
  server.stop();
  return port;
}

/*** Create the smallest standalone Next consumer using only the packed public ZORA API. */
function writeConsumer(consumerRoot: string, tarballPath: string, surfaceRange: string) {
  mkdirSync(join(consumerRoot, 'app'));
  writeFileSync(
    join(consumerRoot, 'package.json'),
    `${JSON.stringify(
      {
        name: 'zora-packed-next-consumer-acceptance',
        private: true,
        scripts: { build: 'next build', start: 'next start' },
        dependencies: {
          '@ankhorage/zora': `file:${tarballPath}`,
          '@ankhorage/surface': surfaceRange,
          next: '16.0.0',
          react: '19.3.1',
          'react-dom': '19.3.1',
          'react-native-web': '0.21.4',
        },
        devDependencies: {
          '@types/react': '19.3.0',
          '@types/react-dom': '19.3.0',
          typescript: '6.0.3',
        },
      },
      null,
      2,
    )}\n`,
  );
  writeFileSync(
    join(consumerRoot, 'app', 'layout.tsx'),
    `import { ZoraWebStyleSheet } from '@ankhorage/zora/web/zora-web-style-sheet';

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" rel="icon" /></head><body>{children}<ZoraWebStyleSheet /><script dangerouslySetInnerHTML={{ __html: "window.__zoraReactNativeWebStyleSheet = document.querySelector('style#react-native-stylesheet');" }} /></body></html>;
}\n`,
  );
  writeFileSync(
    join(consumerRoot, 'next.config.ts'),
    `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@ankhorage/surface', '@ankhorage/zora'],
  turbopack: { resolveAlias: { 'react-native': 'react-native-web' } },
};

export default nextConfig;
`,
  );
  writeFileSync(
    join(consumerRoot, 'tsconfig.json'),
    `${JSON.stringify(
      {
        compilerOptions: {
          allowJs: true,
          esModuleInterop: true,
          incremental: true,
          isolatedModules: true,
          jsx: 'preserve',
          lib: ['dom', 'dom.iterable', 'esnext'],
          module: 'esnext',
          moduleResolution: 'bundler',
          noEmit: true,
          plugins: [{ name: 'next' }],
          resolveJsonModule: true,
          strict: true,
          target: 'ES2017',
        },
        include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
      },
      null,
      2,
    )}\n`,
  );
  writeFileSync(
    join(consumerRoot, 'app', 'page.tsx'),
    `'use client';
import { RuntimeRenderer } from '@ankhorage/runtime';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { ActivityIndicator } from '@ankhorage/zora/web/activity-indicator';
import { Carousel } from '@ankhorage/zora/web/carousel';
import { View } from '@ankhorage/zora/web/view';
import { ZoraProvider } from '@ankhorage/zora/web/runtime';

export default function Page() {
  useEffect(() => { const sheet = document.querySelector<HTMLStyleElement>('style#react-native-stylesheet'); const beforeHydrationSheet = Reflect.get(window, '__zoraReactNativeWebStyleSheet'); const beforeRuleCount = sheet?.sheet?.cssRules.length ?? 0; StyleSheet.create({ hydrationProbe: { opacity: 0.99 } }); document.documentElement.setAttribute('data-hydrated', 'true'); document.documentElement.setAttribute('data-rnw-stylesheet-shared', String(beforeHydrationSheet === sheet)); document.documentElement.setAttribute('data-rnw-dynamic-style-inserted', String((sheet?.sheet?.cssRules.length ?? 0) > beforeRuleCount)); }, []);
  return <main><RuntimeRenderer isRoot node={{ id: 'runtime-rnw-probe', type: 'RuntimeProbe' }} /><ZoraProvider mode="light"><View align="center" flex={1} justify="center" style={{ height: '100vh' }} testID="light-loading-region"><ActivityIndicator size="small" testID="light-spinner" /></View></ZoraProvider><ZoraProvider mode="dark"><View align="center" flex={1} justify="center" style={{ height: '100vh' }} testID="dark-loading-region"><ActivityIndicator size="small" testID="dark-spinner" /></View></ZoraProvider><span id="dark-small-label">Dark mode loading</span><ZoraProvider mode="light"><ActivityIndicator size="small" testID="light-small" /><ActivityIndicator aria-label="Publishing results" size="large" testID="light-large" /><Carousel showArrows showIndicators slides={[{ content: <span data-testid="carousel-slide-one">First carousel slide</span>, key: 'first' }, { content: <span data-testid="carousel-slide-two">Second carousel slide</span>, key: 'second' }]} style={{ height: 160 }} testID="carousel" transition="none" /></ZoraProvider><ZoraProvider mode="dark"><ActivityIndicator aria-labelledby="dark-small-label" size="small" testID="dark-small" /><ActivityIndicator size="large" testID="dark-large" /></ZoraProvider></main>;
}
`,
  );
}

/*** Wait for a live HTTP response rather than assuming Next start is ready after a delay. */
async function waitForHttpAsync(url: string): Promise<void> {
  const deadline = Date.now() + 30_000;
  let lastError: unknown;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Next production consumer did not become HTTP-ready: ${String(lastError)}`);
}

/*** Assert the server response carries all deterministic spinner invariants before browser JavaScript. */
function assertServerHtml(html: string) {
  for (const [testId, dimension] of [
    ['light-spinner', 20],
    ['dark-spinner', 20],
    ['light-small', 20],
    ['light-large', 36],
    ['dark-small', 20],
    ['dark-large', 36],
  ] as const) {
    assert.match(html, new RegExp(`data-testid=\\"${testId}\\"`));
    assert.match(html, new RegExp(`height:${dimension}px`));
    assert.match(html, new RegExp(`width:${dimension}px`));
  }
  assert.match(
    html,
    /<div[^>]*style="[^"]*display:flex[^"]*"[^>]*data-testid="light-loading-region"/,
  );
  assert.match(
    html,
    /<div[^>]*style="[^"]*display:flex[^"]*"[^>]*data-testid="dark-loading-region"/,
  );
  assert.equal((html.match(/id="react-native-stylesheet"/g) ?? []).length, 1);
  assert.match(html, /Unknown component type: RuntimeProbe/);
  assert.match(html, /role="progressbar"/);
  assert.match(html, /aria-label="Loading"/);
  assert.match(html, /aria-label="Publishing results"/);
  assert.match(html, /aria-labelledby="dark-small-label"/);
  assert.match(html, /prefers-reduced-motion: reduce/);
  assert.match(html, /<svg/);
  assert.match(html, /data-testid="carousel"/);
  assert.match(html, /data-testid="carousel-next"/);
  assert.match(html, /First carousel slide/);
  assert.doesNotMatch(html, /Second carousel slide/);
  assert.doesNotMatch(html, /r-width-/i);
}

/*** Test all mode, size, and viewport combinations before and after React hydration. */
async function assertBrowserMatrixAsync(url: string) {
  const browser = await ChromeSession.createAsync(allocatePort());
  try {
    for (const viewport of [
      { height: 900, label: 'desktop', mobile: false, width: 1440 },
      { height: 844, label: 'mobile', mobile: true, width: 390 },
    ] as const) {
      await browser.setViewportAsync(viewport);
      await browser.setScriptsEnabledAsync(false);
      await browser.navigateAsync(url);
      await browser.waitForDocumentAsync();
      await assertMeasurementsAsync(browser, viewport.label, 'server', viewport.height);
      await assertIndicatorVariantsAsync(browser, viewport.label, 'server');
      await browser.setScriptsEnabledAsync(true);
      await browser.navigateAsync(url);
      await browser.waitForHydrationAsync();
      assert.deepEqual(await browser.reactNativeWebStyleSheetStateAsync(), {
        count: 1,
        dynamicStyleInserted: true,
        preserved: true,
      });
      await assertMeasurementsAsync(browser, viewport.label, 'hydrated', viewport.height);
      await assertIndicatorVariantsAsync(browser, viewport.label, 'hydrated');
      await assertCarouselNavigationAsync(browser, viewport.label);
      await browser.emulateReducedMotionAsync();
      const animation = await browser.measureAsync('light-spinner');
      assert.equal(animation.animation, 'none', `${viewport.label} reduced motion still animates.`);
      await browser.clearReducedMotionAsync();
    }
    assert.deepEqual(
      browser.exceptions,
      [],
      `Chromium exceptions:\n${browser.exceptions.join('\n')}`,
    );
    assert.deepEqual(
      browser.consoleErrors,
      [],
      `Chromium console errors:\n${browser.consoleErrors.join('\n')}`,
    );
  } finally {
    browser.close();
  }
}

/*** Verify the packed Carousel hydrates and changes its interactive active slide in Chromium. */
async function assertCarouselNavigationAsync(browser: ChromeSession, viewport: string) {
  assert.deepEqual(await browser.carouselStateAsync(), { first: 'auto' });
  await browser.clickAsync('carousel-next');
  await browser.waitForAsync(
    `(() => document.querySelector('[data-testid="carousel-slide-two"]')?.parentElement && getComputedStyle(document.querySelector('[data-testid="carousel-slide-two"]')?.parentElement).pointerEvents === 'auto')()`,
  );
  assert.deepEqual(await browser.carouselStateAsync(), { first: 'none', second: 'auto' });
}

/*** Assert semantic presentation and fixed bounds for each published spinner size and theme scope. */
async function assertMeasurementsAsync(
  browser: ChromeSession,
  viewport: string,
  phase: string,
  viewportHeight: number,
) {
  for (const [regionId, testId] of [
    ['light-loading-region', 'light-spinner'],
    ['dark-loading-region', 'dark-spinner'],
  ] as const) {
    const measurement = await browser.measureAsync(testId);
    const region = await browser.measureRegionAsync(regionId);
    assert.equal(measurement.width, 20, `${viewport} ${phase} ${testId} width changed.`);
    assert.equal(measurement.height, 20, `${viewport} ${phase} ${testId} height changed.`);
    assert.equal(region.display, 'flex', `${viewport} ${phase} ${regionId} is not flex.`);
    assert.equal(region.height, viewportHeight, `${viewport} ${phase} ${regionId} height changed.`);
    assert.equal(
      measurement.left + measurement.width / 2,
      region.left + region.width / 2,
      `${viewport} ${phase} ${testId} is not horizontally centered.`,
    );
    assert.equal(
      measurement.top + measurement.height / 2,
      region.top + region.height / 2,
      `${viewport} ${phase} ${testId} is not vertically centered.`,
    );
    assert.equal(
      measurement.role,
      'progressbar',
      `${viewport} ${phase} ${testId} lacks semantics.`,
    );
    assert.notEqual(measurement.color, '', `${viewport} ${phase} ${testId} lacks theme color.`);
    if (phase === 'hydrated') assert.equal(measurement.hydrated, 'true');
  }
  assert.deepEqual(
    (await browser.progressbarAccessibleNamesAsync()).sort(),
    ['Dark mode loading', 'Loading', 'Loading', 'Loading', 'Loading', 'Publishing results'].sort(),
    `${viewport} ${phase} progressbars do not expose their expected accessible names.`,
  );
}

/*** Preserve packed public ActivityIndicator size and accessible-name coverage beside the View SSR region. */
async function assertIndicatorVariantsAsync(
  browser: ChromeSession,
  viewport: string,
  phase: string,
) {
  for (const [testId, dimension] of [
    ['light-small', 20],
    ['light-large', 36],
    ['dark-small', 20],
    ['dark-large', 36],
  ] as const) {
    const measurement = await browser.measureAsync(testId);
    assert.equal(measurement.width, dimension, `${viewport} ${phase} ${testId} width changed.`);
    assert.equal(measurement.height, dimension, `${viewport} ${phase} ${testId} height changed.`);
    assert.equal(
      measurement.role,
      'progressbar',
      `${viewport} ${phase} ${testId} lacks semantics.`,
    );
    assert.notEqual(measurement.color, '', `${viewport} ${phase} ${testId} lacks theme color.`);
    if (phase === 'hydrated') assert.equal(measurement.hydrated, 'true');
  }
}

/*** Drive Chromium through CDP so server-only and hydrated frames use the same real browser engine. */
class ChromeSession {
  readonly consoleErrors: string[] = [];
  readonly exceptions: string[] = [];
  private nextId = 1;
  private readonly pending = new Map<
    number,
    { reject(error: Error): void; resolve(value: unknown): void }
  >();

  private constructor(
    private readonly process: ReturnType<typeof Bun.spawn>,
    private readonly socket: WebSocket,
  ) {
    socket.onmessage = (event) => this.handleMessage(event.data);
  }

  static async createAsync(port: number): Promise<ChromeSession> {
    const process = Bun.spawn(
      [
        chromiumCommand,
        '--headless=new',
        '--no-first-run',
        '--no-default-browser-check',
        '--remote-debugging-address=127.0.0.1',
        `--remote-debugging-port=${port}`,
        `--user-data-dir=${join(temporaryRoot, `chrome-${port}`)}`,
        'about:blank',
      ],
      { stderr: 'pipe', stdout: 'pipe' },
    );
    try {
      await waitForHttpAsync(`http://127.0.0.1:${port}/json/version`);
      const response = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
        method: 'PUT',
      });
      const target = (await response.json()) as { readonly webSocketDebuggerUrl?: string };
      assert.ok(target.webSocketDebuggerUrl, 'Chrome did not create a DevTools target.');
      const socket = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise<void>((resolve, reject) => {
        socket.onopen = () => resolve();
        socket.onerror = () => reject(new Error('Chrome DevTools socket failed to open.'));
      });
      const session = new ChromeSession(process, socket);
      await Promise.all(
        ['Page.enable', 'Runtime.enable', 'Log.enable'].map((method) => session.sendAsync(method)),
      );
      return session;
    } catch (error) {
      process.kill();
      throw error;
    }
  }

  async clearReducedMotionAsync() {
    await this.sendAsync('Emulation.setEmulatedMedia', { features: [] });
  }
  async carouselStateAsync(): Promise<{
    readonly first: string | undefined;
    readonly second: string | undefined;
  }> {
    return this.evaluateAsync(
      `(() => { const state = (testId) => { const node = document.querySelector('[data-testid="' + testId + '"]'); return node?.parentElement ? getComputedStyle(node.parentElement).pointerEvents : undefined; }; return { first: state('carousel-slide-one'), second: state('carousel-slide-two') }; })()`,
    );
  }
  async clickAsync(testId: string) {
    await this.evaluateAsync(
      `(() => { const node = document.querySelector('[data-testid="${testId}"]'); if (!(node instanceof HTMLElement)) throw new Error('missing ${testId}'); node.click(); return true; })()`,
    );
  }
  close() {
    this.socket.close();
    this.process.kill();
  }
  async emulateReducedMotionAsync() {
    await this.sendAsync('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
  }
  async measureAsync(testId: string): Promise<SpinnerMeasurement> {
    return this.evaluateAsync(
      `(() => { const node = document.querySelector('[data-testid="${testId}"]'); if (!node) throw new Error('missing ${testId}'); const style = getComputedStyle(node); const rect = node.getBoundingClientRect(); const svg = node.querySelector('svg'); return { animation: svg ? getComputedStyle(svg).animationName : '', color: svg?.querySelector('circle')?.getAttribute('stroke') ?? '', display: style.display, height: rect.height, hydrated: document.documentElement.getAttribute('data-hydrated'), left: rect.left, role: node.getAttribute('role'), top: rect.top, width: rect.width }; })()`,
    );
  }
  async measureRegionAsync(testId: string): Promise<LoadingRegionMeasurement> {
    return this.evaluateAsync(
      `(() => { const node = document.querySelector('[data-testid="${testId}"]'); if (!node) throw new Error('missing ${testId}'); const rect = node.getBoundingClientRect(); return { display: getComputedStyle(node).display, height: rect.height, left: rect.left, top: rect.top, width: rect.width }; })()`,
    );
  }
  async progressbarAccessibleNamesAsync(): Promise<readonly string[]> {
    const response = await this.sendAsync('Accessibility.getFullAXTree');
    assert.ok(
      isRecord(response) && Array.isArray(response.nodes),
      'Chrome returned no accessibility tree.',
    );
    return response.nodes.flatMap((node) => {
      if (
        !isRecord(node) ||
        !isRecord(node.name) ||
        !isRecord(node.role) ||
        node.role.value !== 'progressbar' ||
        typeof node.name.value !== 'string'
      )
        return [];
      return [node.name.value];
    });
  }
  async reactNativeWebStyleSheetStateAsync(): Promise<{
    readonly count: number;
    readonly dynamicStyleInserted: boolean;
    readonly preserved: boolean;
  }> {
    return this.evaluateAsync(
      `({ count: document.querySelectorAll('style#react-native-stylesheet').length, dynamicStyleInserted: document.documentElement.getAttribute('data-rnw-dynamic-style-inserted') === 'true', preserved: document.documentElement.getAttribute('data-rnw-stylesheet-shared') === 'true' })`,
    );
  }
  async navigateAsync(url: string) {
    await this.sendAsync('Page.navigate', { url });
  }
  async setScriptsEnabledAsync(enabled: boolean) {
    await this.sendAsync('Emulation.setScriptExecutionDisabled', { value: !enabled });
  }
  async setViewportAsync(viewport: {
    readonly height: number;
    readonly mobile: boolean;
    readonly width: number;
  }) {
    await this.sendAsync('Emulation.setDeviceMetricsOverride', {
      deviceScaleFactor: 1,
      height: viewport.height,
      mobile: viewport.mobile,
      width: viewport.width,
    });
  }
  async waitForDocumentAsync() {
    await this.waitForAsync(`document.readyState === 'complete'`);
  }
  async waitForHydrationAsync() {
    await this.waitForAsync(`document.documentElement.getAttribute('data-hydrated') === 'true'`);
  }
  private async evaluateAsync<T>(expression: string): Promise<T> {
    const response = await this.sendAsync('Runtime.evaluate', {
      awaitPromise: true,
      expression,
      returnByValue: true,
    });
    assert.ok(
      isRecord(response) && isRecord(response.result) && 'value' in response.result,
      `Chrome returned no value for ${expression}`,
    );
    return response.result.value as T;
  }
  private handleMessage(data: unknown) {
    const message = JSON.parse(String(data)) as {
      readonly id?: number;
      readonly method?: string;
      readonly params?: {
        readonly exceptionDetails?: { readonly text?: string };
        readonly entry?: { readonly level?: string; readonly text?: string };
      };
      readonly result?: unknown;
    };
    if (message.method === 'Runtime.exceptionThrown')
      this.exceptions.push(message.params?.exceptionDetails?.text ?? 'Unknown exception');
    if (message.method === 'Log.entryAdded' && message.params?.entry?.level === 'error')
      this.consoleErrors.push(message.params.entry.text ?? 'Unknown console error');
    if (message.id === undefined) return;
    const pending = this.pending.get(message.id);
    if (!pending) return;
    this.pending.delete(message.id);
    pending.resolve(message.result);
  }
  private sendAsync(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { reject, resolve });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }
  private async waitForAsync(expression: string) {
    const deadline = Date.now() + 30_000;
    while (Date.now() < deadline) {
      if (await this.evaluateAsync<boolean>(expression)) return;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    throw new Error(`Timed out waiting for ${expression}`);
  }
}

/*** Narrow untyped CDP response values before accessing their nested result payload. */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/*** Read the canonical Surface range that the packed consumer must satisfy directly. */
function readSurfaceRange(packageRoot: string): string {
  const packageJson = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as {
    readonly dependencies?: Readonly<Record<string, string>>;
  };
  const surfaceRange = packageJson.dependencies?.['@ankhorage/surface'];

  assert.match(surfaceRange ?? '', /^\^\d+\.\d+\.\d+$/);
  return surfaceRange ?? '';
}

/*** Verify that the packed consumer resolves Surface through ZORA's published dependency range. */
function assertPublishedSurfaceGraph(consumerRoot: string): void {
  const consumerPackage = JSON.parse(readFileSync(join(consumerRoot, 'package.json'), 'utf8')) as {
    readonly dependencies?: Readonly<Record<string, string>>;
  };
  const zoraPackage = JSON.parse(
    readFileSync(join(consumerRoot, 'node_modules', '@ankhorage', 'zora', 'package.json'), 'utf8'),
  ) as { readonly dependencies?: Readonly<Record<string, string>> };
  const surfacePackage = JSON.parse(
    readFileSync(
      join(consumerRoot, 'node_modules', '@ankhorage', 'surface', 'package.json'),
      'utf8',
    ),
  ) as { readonly version?: string };
  const surfaceRange = zoraPackage.dependencies?.['@ankhorage/surface'];

  assert.match(
    surfaceRange ?? '',
    /^\^\d+\.\d+\.\d+$/,
    'ZORA must publish a compatible Surface range.',
  );
  assert.ok(
    surfacePackage.version && Bun.semver.satisfies(surfacePackage.version, surfaceRange),
    `Resolved Surface ${surfacePackage.version ?? 'version'} is outside ZORA's published ${surfaceRange} range.`,
  );
  assert.equal(
    consumerPackage.dependencies?.['@ankhorage/surface'],
    surfaceRange,
    'The Next consumer must declare the same Surface range as the packed ZORA candidate.',
  );
}

/*** Verify the packed web consumer has one React 19.3 runtime accepted by ZORA's public peer contract. */
function assertPublishedReactGraph(consumerRoot: string): void {
  const zoraRoot = join(consumerRoot, 'node_modules', '@ankhorage', 'zora');
  const consumerPackage = JSON.parse(readFileSync(join(consumerRoot, 'package.json'), 'utf8')) as {
    readonly dependencies?: Readonly<Record<string, string>>;
  };
  const zoraPackage = JSON.parse(readFileSync(join(zoraRoot, 'package.json'), 'utf8')) as {
    readonly peerDependencies?: Readonly<Record<string, string>>;
  };
  const reactPackage = JSON.parse(
    readFileSync(join(consumerRoot, 'node_modules', 'react', 'package.json'), 'utf8'),
  ) as { readonly version?: string };
  const reactDomPackage = JSON.parse(
    readFileSync(join(consumerRoot, 'node_modules', 'react-dom', 'package.json'), 'utf8'),
  ) as { readonly version?: string };
  const reactPeer = zoraPackage.peerDependencies?.react;

  assert.equal(consumerPackage.dependencies?.react, '19.3.1');
  assert.equal(consumerPackage.dependencies?.['react-dom'], '19.3.1');
  assert.equal(reactPackage.version, '19.3.1');
  assert.equal(reactDomPackage.version, '19.3.1');
  assert.ok(
    reactPeer && Bun.semver.satisfies(reactPackage.version, reactPeer),
    `React ${reactPackage.version ?? 'version'} is outside ZORA's published ${reactPeer ?? 'missing'} peer range.`,
  );
  assert.equal(
    existsSync(join(zoraRoot, 'node_modules', 'react', 'package.json')),
    false,
    'The packed ZORA web consumer must not install a second React runtime.',
  );
}

try {
  const packageRoot = join(temporaryRoot, 'package');
  const consumerRoot = join(temporaryRoot, 'consumer');
  run(['bun', 'run', 'build'], repositoryRoot);
  mkdirSync(packageRoot);
  run(
    ['npm', 'pack', '--ignore-scripts', '--silent', '--pack-destination', packageRoot],
    repositoryRoot,
    { npm_config_cache: join(temporaryRoot, 'npm-cache') },
  );
  const tarballs = readdirSync(packageRoot).filter((name) => name.endsWith('.tgz'));
  assert.equal(tarballs.length, 1, 'Expected exactly one packed ZORA tarball.');
  mkdirSync(consumerRoot);
  writeConsumer(
    consumerRoot,
    join(packageRoot, tarballs[0] ?? ''),
    readSurfaceRange(repositoryRoot),
  );
  run(['bun', 'install', '--ignore-scripts'], consumerRoot, {
    BUN_INSTALL_CACHE_DIR: join(temporaryRoot, 'bun-cache'),
    TMPDIR: temporaryRoot,
  });
  assertPublishedSurfaceGraph(consumerRoot);
  assertPublishedReactGraph(consumerRoot);
  run(['bun', 'run', 'build'], consumerRoot);
  const port = allocatePort();
  const server = Bun.spawn(['bun', 'run', 'start', '--', '--port', String(port)], {
    cwd: consumerRoot,
    env: { ...process.env, CI: '1', NEXT_TELEMETRY_DISABLED: '1' },
    stderr: 'pipe',
    stdout: 'pipe',
  });
  try {
    const url = `http://127.0.0.1:${port}`;
    await waitForHttpAsync(url);
    assertServerHtml(await (await fetch(url)).text());
    await assertBrowserMatrixAsync(url);
  } finally {
    server.kill();
  }
  console.log(
    'Packed Next 16 production consumer SSR and Chromium ActivityIndicator matrix passed.',
  );
} finally {
  rmSync(temporaryRoot, { force: true, recursive: true });
}
