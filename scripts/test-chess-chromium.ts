import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { reserveTcpPort } from '@ankhorage/utility/node/net';

import { ChromiumSession } from './utils/ChromiumSession';
import { assert } from './utils/assert';
import { openChromiumPageAsync } from './utils/openChromiumPageAsync';
import { spawnChromium } from './utils/spawnChromium';

type ChessRect = Readonly<{ height: number; width: number; x: number; y: number }>;
type ChessState = Readonly<{
  events: readonly string[];
  moves: readonly { readonly from: Cell; readonly to: Cell }[];
  rects: Readonly<Record<string, ChessRect>>;
}>;
type Cell = Readonly<{ column: number; row: number }>;

const repositoryRoot = resolve(import.meta.dir, '..');
const temporaryRoot = mkdtempSync(join(tmpdir(), 'zora-chess-chromium-'));
const reactNativeWebEntry = Bun.resolveSync('react-native-web', repositoryRoot);
const chromiumCommand =
  process.env.CHROME_BIN ??
  (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : 'google-chrome');

/*** Exercise ChessBoard's real React Native Web hit targets through Chromium native input. */
async function testChessChromiumAsync() {
  const bundlePath = join(temporaryRoot, 'chess-acceptance.js');
  const build = await Bun.build({
    entrypoints: [join(repositoryRoot, 'test-fixtures/chessChromiumAcceptance.tsx')],
    format: 'esm',
    naming: 'chess-acceptance.js',
    outdir: temporaryRoot,
    plugins: [
      {
        name: 'react-native-web',
        setup(build) {
          build.onResolve({ filter: /^react-native$/ }, () => ({ path: reactNativeWebEntry }));
        },
      },
    ],
    target: 'browser',
  });
  assert(build.success, build.logs.map(({ message }) => message).join('\n'));
  const server = Bun.serve({
    fetch(request) {
      return new URL(request.url).pathname === '/chess-acceptance.js'
        ? new Response(Bun.file(bundlePath))
        : new Response(
            '<!doctype html><meta charset="utf-8"><script type="module" src="/chess-acceptance.js"></script>',
            { headers: { 'content-type': 'text/html' } },
          );
    },
    port: 0,
  });
  const browser = await ChromeSession.createAsync(await reserveTcpPort());
  try {
    await browser.navigateAsync(`http://127.0.0.1:${server.port}`);
    const initial = await browser.waitForStateAsync((state) => hasRects(state));
    assertRectangles(initial.rects);
    assertOrientation(initial.rects);
    await browser.clickRectAsync(requireRect(initial, 'white-cell-a2'));
    await browser.touchRectAsync(requireRect(initial, 'white-cell-b2'));
    const interacted = await browser.waitForStateAsync(
      (state) => state.events.length === 2 && state.moves.length === 1,
    );
    assert(
      JSON.stringify(interacted.events) === JSON.stringify(['press:1:2', 'press:2:2']),
      `ChessBoard did not emit caller-owned cell intents: ${JSON.stringify(interacted.events)}`,
    );
    assert(
      JSON.stringify(interacted.moves) ===
        JSON.stringify([{ from: { column: 1, row: 2 }, to: { column: 2, row: 2 } }]),
      `ChessBoard did not emit the caller-owned move attempt: ${JSON.stringify(interacted.moves)}`,
    );
    await browser.resizeAsync(420);
    const resized = await browser.waitForStateAsync((state) => {
      const before = initial.rects['white-cell-a2'];
      const after = state.rects['white-cell-a2'];
      return (
        before !== undefined && after !== undefined && after.width > 0 && after.width < before.width
      );
    });
    assertRectangles(resized.rects);
    await browser.clickRectAsync(requireRect(resized, 'black-cell-c1'));
    const responsive = await browser.waitForStateAsync((state) => state.events.length === 3);
    assert(
      responsive.events.at(-1) === 'press:3:1',
      `Resized target did not emit the expected intent: ${JSON.stringify(responsive.events)}`,
    );
    assert(
      browser.exceptions.length === 0,
      `Chromium exceptions: ${browser.exceptions.join('\n')}`,
    );
    assert(
      browser.consoleErrors.length === 0,
      `Chromium console errors: ${browser.consoleErrors.join('\n')}`,
    );
    console.log(
      'Chromium ChessBoard acceptance passed: rectangular white/black targets, mouse/touch intents, and responsive targets.',
    );
  } finally {
    browser.close();
    server.stop();
  }
}

/*** Confirm every tested native target has a non-zero square rectangle. */
function assertRectangles(rects: Readonly<Record<string, ChessRect>>) {
  for (const [testId, rect] of Object.entries(rects)) {
    assert(
      rect.width > 0 && rect.height > 0 && rect.x > 0 && rect.y > 0,
      `Expected non-zero rectangle for ${testId}: ${JSON.stringify(rect)}`,
    );
    assert(
      Math.abs(rect.width - rect.height) < 0.01,
      `Expected square target for ${testId}: ${JSON.stringify(rect)}`,
    );
  }
}

/*** Confirm opposite orientations place the same coordinate at opposite horizontal edges. */
function assertOrientation(rects: Readonly<Record<string, ChessRect>>) {
  const white = requireRect({ rects } as ChessState, 'white-cell-a2');
  const black = requireRect({ rects } as ChessState, 'black-cell-a2');
  assert(
    white.x < black.x,
    `Expected a2 to reverse horizontally by orientation: ${JSON.stringify({ white, black })}`,
  );
}

/*** Require a target rectangle before native input dispatch. */
function requireRect(state: Pick<ChessState, 'rects'>, testId: string): ChessRect {
  const rect = state.rects[testId];
  assert(rect !== undefined, `Missing rendered target ${testId}.`);
  return rect;
}

/*** Require the initial fixture's test targets to exist. */
function hasRects(state: ChessState) {
  return ['white-cell-a2', 'white-cell-b2', 'black-cell-a2', 'black-cell-c1'].every(
    (testId) => state.rects[testId] !== undefined,
  );
}

/*** Drive headless Chromium only through its public DevTools Protocol endpoint. */
class ChromeSession extends ChromiumSession {
  static async createAsync(debugPort: number): Promise<ChromeSession> {
    const process = spawnChromium(chromiumCommand, temporaryRoot, debugPort);
    try {
      const socket = await openChromiumPageAsync(debugPort);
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

  async navigateAsync(url: string) {
    await this.sendAsync('Page.navigate', { url });
  }
  async resizeAsync(width: number) {
    await this.evaluateAsync(`window.chessAcceptance.resize(${width}); true`);
  }
  async clickRectAsync(rect: ChessRect) {
    await this.mouseAsync(rect, 'mousePressed');
    await this.mouseAsync(rect, 'mouseReleased');
  }
  async touchRectAsync(rect: ChessRect) {
    const touch = { id: 1, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    await this.sendAsync('Input.dispatchTouchEvent', { touchPoints: [touch], type: 'touchStart' });
    await this.sendAsync('Input.dispatchTouchEvent', { touchPoints: [], type: 'touchEnd' });
  }
  async waitForStateAsync(predicate: (state: ChessState) => boolean): Promise<ChessState> {
    const deadline = Date.now() + 30_000;
    let last: ChessState | null = null;
    while (Date.now() < deadline) {
      const state = await this.evaluateAsync<ChessState | null>(
        'window.chessAcceptance?.read() ?? null',
      );
      last = state;
      if (state !== null && predicate(state)) return state;
      await this.evaluateAsync('new Promise((resolve) => requestAnimationFrame(resolve))');
    }
    throw new Error(`Timed out waiting for ChessBoard state: ${JSON.stringify(last)}`);
  }
  private async mouseAsync(rect: ChessRect, type: 'mousePressed' | 'mouseReleased') {
    await this.sendAsync('Input.dispatchMouseEvent', {
      type,
      x: rect.x + rect.width / 2,
      y: rect.y + rect.height / 2,
      button: 'left',
      clickCount: 1,
    });
  }
}

try {
  await testChessChromiumAsync();
} finally {
  rmSync(temporaryRoot, { force: true, recursive: true });
}
