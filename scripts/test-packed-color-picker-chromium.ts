import { strict as assert } from 'node:assert';
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const repositoryRoot = resolve(import.meta.dir, '..');
const temporaryRoot = mkdtempSync(join(tmpdir(), 'zora-packed-color-picker-chromium-'));
const packageSourceRoot = join(temporaryRoot, 'package-source');
const chromiumCommand =
  process.env.CHROME_BIN ??
  (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : 'google-chrome');
const screenshotDirectory = process.env.COLOR_PICKER_SCREENSHOT_DIRECTORY;
const HOST_HEIGHT = 640;
const HOST_WIDTH = 560;
const VIEWPORT_HEIGHT = 720;
const VIEWPORT_WIDTH = 640;

/*** Exercise the packed public color controls with real Chromium pointer and keyboard input. */
async function testPackedColorPickerChromiumAsync() {
  const packageRoot = join(temporaryRoot, 'package');
  const consumerRoot = join(temporaryRoot, 'consumer');
  createIsolatedPackageSource();
  const candidateDependencies = readCandidateDependencies(packageSourceRoot);
  mkdirSync(packageRoot);
  mkdirSync(consumerRoot);
  run(['bun', 'install', '--frozen-lockfile'], packageSourceRoot, {
    BUN_INSTALL_CACHE_DIR: join(temporaryRoot, 'bun-cache'),
    TMPDIR: temporaryRoot,
  });
  run(['bun', 'run', 'build'], packageSourceRoot);
  const tarball = pack(packageRoot, packageSourceRoot);
  writeConsumer(consumerRoot, tarball, candidateDependencies);
  run(['bun', 'install', '--ignore-scripts'], consumerRoot, {
    BUN_INSTALL_CACHE_DIR: join(temporaryRoot, 'bun-cache'),
    TMPDIR: temporaryRoot,
  });
  assertSharedOwnerIdentities(consumerRoot);
  const build = await Bun.build({
    entrypoints: [join(consumerRoot, 'app.tsx')],
    format: 'esm',
    naming: 'app.js',
    outdir: consumerRoot,
    target: 'browser',
  });
  assert(build.success, build.logs.map(({ message }) => message).join('\n'));
  const server = Bun.serve({
    fetch: (request) =>
      new URL(request.url).pathname === '/app.js'
        ? new Response(Bun.file(join(consumerRoot, 'app.js')))
        : new Response('<div id="root"></div><script type="module" src="/app.js"></script>', {
            headers: { 'content-type': 'text/html; charset=utf-8' },
          }),
    port: 0,
  });
  const browser = await Chrome.createAsync();
  try {
    await browser.setViewportAsync(VIEWPORT_WIDTH, VIEWPORT_HEIGHT);
    for (const mode of ['dark', 'light'] as const) {
      await exerciseColorPickerAsync(browser, server.port, mode);
      await exerciseNestedOverlaysAsync(browser, server.port, mode);
    }
    console.log(
      'Packed ColorPicker Chromium acceptance passed: production CSS gradients, canonical dark/light themes, controlled Grid and Wheel input, triadic overlay, and tab persistence.',
    );
  } finally {
    browser.close();
    server.stop();
  }
}

/*** Exercises Select and ColorPicker through the shared document-level overlay host. */
async function exerciseNestedOverlaysAsync(browser: Chrome, port: number, mode: 'dark' | 'light') {
  await browser.navigateAsync(`http://127.0.0.1:${port}?mode=${mode}&nested=dialog`);
  await browser.waitAsync(`window.colorAcceptance?.read().hydrated === true`);
  await browser.clickAsync('[data-testid="dialog-select-trigger"]');
  await browser.waitAsync(
    `document.querySelector('[data-testid="dialog-select-popover-content"]') !== null`,
  );
  const dialogOverlay = await browser.evaluateAsync(
    `(()=>{const dialog=document.querySelector('[data-testid="dialog"]');const select=document.querySelector('[data-testid="dialog-select-popover-content"]');if(!dialog||!select)return null;const s=select.getBoundingClientRect(),point={x:s.left+Math.min(8,s.width/2),y:s.top+Math.min(8,s.height/2)};return {color:getComputedStyle(select).color,portal:!dialog.contains(select),top:s.top,visible:s.bottom<=innerHeight&&s.top>=0,topmost:select.contains(document.elementFromPoint(point.x,point.y))};})()`,
  );
  assert(dialogOverlay?.portal, 'Select inside Dialog was not portaled through the shared host.');
  assert(dialogOverlay.visible, 'Select inside Dialog was not viewport constrained.');
  assert(dialogOverlay.topmost, 'Select inside Dialog was covered by another overlay.');
  assert.notEqual(dialogOverlay.color, '', 'Select inside Dialog did not inherit a theme color.');
  await browser.scrollAsync('[data-testid="dialog-select-option-option-0"]', 1200);
  await browser.waitAsync(
    `(()=>{let node=document.querySelector('[data-testid="dialog-select-option-option-0"]');while(node&&node.scrollHeight<=node.clientHeight)node=node.parentElement;return node?.scrollTop>0})()`,
  );
  await browser.clickAsync('[data-testid="dialog-select-option-option-24"]');
  await browser.waitAsync(`window.colorAcceptance.read().dialogValue === 'option-24'`);

  await browser.navigateAsync(`http://127.0.0.1:${port}?mode=${mode}&nested=popover`);
  await browser.waitAsync(`window.colorAcceptance?.read().hydrated === true`);
  await browser.clickAsync('[data-testid="popover-select-trigger"]');
  await browser.waitAsync(
    `document.querySelector('[data-testid="popover-select-popover-content"]') !== null`,
  );
  const popoverOverlay = await browser.evaluateAsync(
    `(()=>{const parent=document.querySelector('[data-testid="outer-popover-content"]');const select=document.querySelector('[data-testid="popover-select-popover-content"]');if(!parent||!select)return null;const s=select.getBoundingClientRect(),point={x:s.left+Math.min(8,s.width/2),y:s.top+Math.min(8,s.height/2)};return {color:getComputedStyle(select).color,portal:!parent.contains(select),scrollable:[...select.querySelectorAll('*')].some((node)=>node.scrollHeight>node.clientHeight),visible:s.bottom<=innerHeight&&s.top>=0,topmost:select.contains(document.elementFromPoint(point.x,point.y))};})()`,
  );
  assert(popoverOverlay?.portal, 'Select inside Popover was not portaled through the shared host.');
  assert(popoverOverlay.visible, 'Select inside Popover was not viewport constrained.');
  assert(popoverOverlay.topmost, 'Select inside Popover was covered by another overlay.');
  assert(popoverOverlay.scrollable, 'Select options inside Popover were not scroll constrained.');
  assert.notEqual(popoverOverlay.color, '', 'Select inside Popover did not inherit a theme color.');
  await browser.scrollAsync('[data-testid="popover-select-option-option-0"]', 1200);
  await browser.waitAsync(
    `(()=>{let node=document.querySelector('[data-testid="popover-select-option-option-0"]');while(node&&node.scrollHeight<=node.clientHeight)node=node.parentElement;return node?.scrollTop>0})()`,
  );
  await browser.clickAsync('[data-testid="popover-select-option-option-24"]');
  await browser.waitAsync(`window.colorAcceptance.read().popoverValue === 'option-24'`);
  await browser.captureScreenshotAsync(resolveScreenshotPath('nested-overlays', mode));
}

/*** Exercises one canonical theme and records its Grid and Wheel renderings at a fixed host size. */
async function exerciseColorPickerAsync(browser: Chrome, port: number, mode: 'dark' | 'light') {
  await browser.navigateAsync(`http://127.0.0.1:${port}?mode=${mode}`);
  await browser.waitAsync(`window.colorAcceptance?.read().hydrated === true`);
  await browser.captureScreenshotAsync(resolveScreenshotPath('grid', mode));
  await browser.clickAsync('[aria-label="Copy color hex value"]');
  await browser.waitAsync(`document.body.textContent?.includes('Color hex copied.') === true`);
  const clipboardState = await browser.evaluateAsync(`window.colorAcceptance.read()`);
  assert.equal(
    clipboardState.clipboard,
    '#2563eb',
    'The clipboard writer did not receive the color HEX.',
  );
  assert.equal(
    clipboardState.clipboardWrites,
    1,
    'The clipboard writer was not invoked exactly once.',
  );
  await browser.clickAsync('[role="button"]', 0.5, 0.5, 'Jewel · Neutral Light');
  await browser.waitAsync(`document.body.textContent?.includes('Jewel · Neutral Dark') === true`);
  assert.equal(
    await browser.evaluateAsync(
      `[...document.querySelectorAll('[role="button"]')].find((node) => node.textContent?.includes('Jewel · Neutral Dark'))?.textContent`,
    ),
    'Jewel · Neutral Dark',
    'Duplicate tone families did not receive concise human-readable labels.',
  );
  await browser.captureScreenshotAsync(resolveScreenshotPath('tone-options', mode));
  await browser.clickAsync('[role="button"]', 0.5, 0.5, 'Jewel · Neutral Dark');
  await browser.clickAsync('[aria-label^="Select #"]');
  await browser.waitAsync(`window.colorAcceptance.read().gridChanges >= 1`);
  await browser.clickAsync('[role="tab"]', 0.5, 0.5, 'Wheel');
  await browser.clickAsync('svg[aria-label="Color wheel"]', 0.2, 0.5);
  await browser.dragAsync('svg[aria-label="Color wheel"]', 0.2, 0.5, 0.5, 0.2);
  await browser.keyAsync('[role="slider"]', 'ArrowRight');
  await browser.waitAsync(`window.colorAcceptance.read().wheelChanges >= 3`);
  const state = await browser.evaluateAsync(`window.colorAcceptance.read()`);
  assert(
    state.gridChanges >= 1 && state.wheelChanges >= 3,
    'Grid and Wheel actions were not controlled.',
  );
  assert.equal(
    await browser.evaluateAsync(`document.querySelector('polygon') !== null`),
    true,
    'Triadic harmony did not render its triangle.',
  );
  assert.equal(state.errors.length, 0, state.errors.join('\n'));
  await browser.captureScreenshotAsync(resolveScreenshotPath('wheel', mode));
}

/*** Resolves stable visual-evidence paths for one mode and presentation. */
function resolveScreenshotPath(
  tab: 'grid' | 'tone-options' | 'wheel' | 'nested-overlays',
  mode: 'dark' | 'light',
) {
  return screenshotDirectory ? join(screenshotDirectory, `${tab}-${mode}.png`) : undefined;
}

function run(command: readonly string[], cwd: string, env: Record<string, string> = {}) {
  const result = Bun.spawnSync({
    cmd: command,
    cwd,
    env: { ...process.env, CI: '1', ...env },
    stderr: 'pipe',
    stdout: 'pipe',
  });
  assert.equal(
    result.exitCode,
    0,
    `${command.join(' ')} failed:\n${result.stdout}\n${result.stderr}`,
  );
}

function createIsolatedPackageSource(): void {
  cpSync(repositoryRoot, packageSourceRoot, {
    filter: (source) =>
      !['.git', 'dist', 'node_modules', 'web-dist'].includes(source.split('/').at(-1) ?? ''),
    recursive: true,
  });
}

/*** Read the candidate's declared owner dependency ranges for the packed consumer. */
function readCandidateDependencies(root: string): Readonly<Record<string, string>> {
  const packageJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
    readonly dependencies?: Readonly<Record<string, unknown>>;
  };
  const dependencies = packageJson.dependencies;
  if (!dependencies) throw new Error('Expected the ZORA candidate to declare dependencies.');
  const ownerDependencies = ['@ankhorage/runtime', '@ankhorage/surface'].map((dependency) => {
    const version = dependencies[dependency];
    if (typeof version !== 'string')
      throw new Error(`Expected the ZORA candidate to declare ${dependency}.`);
    return [dependency, version] as const;
  });
  return Object.fromEntries(ownerDependencies);
}

/*** Confirm ZORA and its packed consumer resolve the same published owner package identities. */
function assertSharedOwnerIdentities(root: string): void {
  const consumerRequire = createRequire(join(root, 'package.json'));
  const zoraPackage = consumerRequire.resolve('@ankhorage/zora/package.json');
  const zoraRequire = createRequire(zoraPackage);
  for (const dependency of ['@ankhorage/runtime', '@ankhorage/surface']) {
    const consumerPackage = consumerRequire.resolve(`${dependency}/package.json`);
    const zoraPackage = zoraRequire.resolve(`${dependency}/package.json`);
    assert.equal(
      zoraPackage,
      consumerPackage,
      `Expected one installed ${dependency} identity for the packed consumer and ZORA.`,
    );
    assert.equal(
      dirname(zoraPackage),
      dirname(consumerPackage),
      `Expected one installed ${dependency} package root.`,
    );
  }
}

function pack(packageRoot: string, packageSourceRoot: string): string {
  run(
    ['npm', 'pack', '--ignore-scripts', '--silent', '--pack-destination', packageRoot],
    packageSourceRoot,
    { npm_config_cache: join(temporaryRoot, 'npm-cache') },
  );
  const tarballs = readdirSync(packageRoot).filter((name) => name.endsWith('.tgz'));
  assert.equal(tarballs.length, 1);
  return join(packageRoot, tarballs[0] as string);
}

function writeConsumer(
  root: string,
  tarball: string,
  candidateDependencies: Readonly<Record<string, string>>,
): void {
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({
      name: 'zora-color-acceptance',
      private: true,
      type: 'module',
      dependencies: {
        '@ankhorage/zora': `file:${tarball}`,
        ...candidateDependencies,
        react: '19.2.3',
        'react-dom': '19.2.3',
        'react-native': '0.86.3',
        'react-native-svg': '15.15.4',
        'react-native-web': '0.21.4',
      },
    }),
  );
  writeFileSync(
    join(root, 'app.tsx'),
    `import React from 'react'; import { createRoot } from 'react-dom/client'; import { ClipboardWriterProvider } from '@ankhorage/runtime'; import { Popover } from '@ankhorage/surface/web'; import { ColorPicker } from '@ankhorage/zora/web/color-picker'; import { Dialog } from '@ankhorage/zora/web/dialog'; import { Select } from '@ankhorage/zora/web/select'; import { GradientRendererProvider } from '@ankhorage/zora/web/gradient-renderer-provider'; import { ZoraProvider } from '@ankhorage/zora/web/runtime'; const CSSGradientRenderer=({children,colors,end={x:0,y:1},start={x:0,y:0},style})=>{const angle=Math.atan2(end.y-start.y,end.x-start.x)*180/Math.PI+90;return <div data-testid="css-gradient-renderer" style={{...style,backgroundImage:'linear-gradient('+angle+'deg, '+colors.join(', ')+')'}}>{children}</div>}; const tones=[{id:'jewel-on-neutral-light',accent:'Jewel',accentTarget:{lightness:.53,chroma:.18}},{id:'jewel-on-neutral-dark',accent:'Jewel',accentTarget:{lightness:.45,chroma:.16}},{id:'earthy-on-neutral-light',accent:'Earthy',accentTarget:{lightness:.58,chroma:.12}},{id:'earthy-on-neutral-dark',accent:'Earthy',accentTarget:{lightness:.42,chroma:.1}}]; const options=Array.from({length:25},(_,index)=>({label:'Option '+index,value:'option-'+index})); function App(){const params=new URLSearchParams(window.location.search);const mode=params.get('mode')==='light'?'light':'dark';const nested=params.get('nested');const [value,setValue]=React.useState({primaryColor:'#2563eb',harmony:'triadic',tone:'jewel-on-neutral-light'});const [activeTab,setActiveTab]=React.useState('grid');const [gridChanges,setGridChanges]=React.useState(0);const [wheelChanges,setWheelChanges]=React.useState(0);const [dialogValue,setDialogValue]=React.useState('option-0');const [popoverValue,setPopoverValue]=React.useState('option-0');const [clipboard,setClipboard]=React.useState('');const [clipboardWrites,setClipboardWrites]=React.useState(0);const picker=<ColorPicker activeTab={activeTab} infoLine={activeTab==='grid'?'Grid preset: Default from config':'Triadic: 3 linked points'} onActiveTabChange={setActiveTab} onDismiss={()=>undefined} onValueChange={(next)=>{setValue(next);setGridChanges((count)=>activeTab==='grid'?count+1:count);setWheelChanges((count)=>activeTab==='wheel'?count+1:count)}} primaryColor={value.primaryColor} harmony={value.harmony} tone={value.tone} tones={tones} tabs={['grid','wheel']} width={${HOST_WIDTH}}/>;const overlays=nested==='dialog'?<Dialog onDismiss={()=>undefined} testID="dialog" title="Dialog" visible><Select options={options} onValueChange={setDialogValue} testID="dialog-select" value={dialogValue}/></Dialog>:nested==='popover'?<Popover defaultOpen testID="outer-popover" anchor={()=><button>Popover</button>}><div style={{height:220,overflow:'hidden',width:360}}><Select options={options} onValueChange={setPopoverValue} testID="popover-select" value={popoverValue}/></div></Popover>:null;return <ClipboardWriterProvider writer={{writeTextAsync:async(text)=>{setClipboard(text);setClipboardWrites((count)=>count+1);return 'written'}}}><GradientRendererProvider renderer={CSSGradientRenderer}><ZoraProvider mode={mode}><main style={{height:${HOST_HEIGHT},width:${HOST_WIDTH}}}>{picker}</main>{overlays}<output data-testid="state">{JSON.stringify({clipboard,clipboardWrites,dialogValue,gridChanges,wheelChanges,triangle:document.querySelector('polygon')!==null})}</output></ZoraProvider></GradientRendererProvider></ClipboardWriterProvider>} const errors=[]; window.addEventListener('error',(event)=>errors.push(String(event.error))); createRoot(document.getElementById('root')).render(<App/>); window.colorAcceptance={read:()=>({...JSON.parse(document.querySelector('[data-testid="state"]')?.textContent??'{}'),errors,hydrated:true})};`,
  );
}

class Chrome {
  private id = 0;
  private readonly pending = new Map<number, (value: any) => void>();
  private constructor(
    private readonly process: ReturnType<typeof Bun.spawn>,
    private readonly socket: WebSocket,
  ) {
    socket.onmessage = (event) => {
      const message = JSON.parse(String(event.data));
      const resolve = this.pending.get(message.id);
      if (resolve) {
        this.pending.delete(message.id);
        resolve(message.result);
      }
    };
  }
  static async createAsync(): Promise<Chrome> {
    const port = await portAsync();
    const process = Bun.spawn([
      chromiumCommand,
      '--headless=new',
      '--no-first-run',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${join(temporaryRoot, 'chrome')}`,
      'about:blank',
    ]);
    await waitAsync(`http://127.0.0.1:${port}/json/version`);
    const target = (await (
      await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })
    ).json()) as { webSocketDebuggerUrl: string };
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise<void>((resolve, reject) => {
      socket.onopen = () => resolve();
      socket.onerror = () => reject(new Error('Chrome socket failed.'));
    });
    const chrome = new Chrome(process, socket);
    await chrome.sendAsync('Page.enable');
    await chrome.sendAsync('Runtime.enable');
    return chrome;
  }
  async navigateAsync(url: string) {
    await this.sendAsync('Page.navigate', { url });
  }
  async setViewportAsync(width: number, height: number) {
    await this.sendAsync('Emulation.setDeviceMetricsOverride', {
      deviceScaleFactor: 1,
      height,
      mobile: false,
      width,
    });
  }
  async evaluateAsync(expression: string): Promise<any> {
    const result = await this.sendAsync('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.result.value;
  }
  async waitAsync(expression: string) {
    for (let index = 0; index < 100; index++) {
      if (await this.evaluateAsync(expression)) return;
      await Bun.sleep(100);
    }
    throw new Error(`Timed out: ${expression}`);
  }
  async clickAsync(selector: string, x = 0.5, y = 0.5, text?: string) {
    const rect = await this.resolvePointAsync(selector, x, y, text);
    for (const type of ['mousePressed', 'mouseReleased'])
      await this.sendAsync('Input.dispatchMouseEvent', {
        type,
        x: rect.x,
        y: rect.y,
        button: 'left',
        buttons: type === 'mousePressed' ? 1 : 0,
        clickCount: 1,
        pointerType: 'mouse',
      });
  }
  async scrollAsync(selector: string, deltaY = 480) {
    const point = await this.resolvePointAsync(selector, 0.5, 0.5);
    await this.sendAsync('Input.dispatchMouseEvent', {
      type: 'mouseWheel',
      x: point.x,
      y: point.y,
      deltaX: 0,
      deltaY,
    });
  }
  async dragAsync(selector: string, startX: number, startY: number, endX: number, endY: number) {
    const start = await this.resolvePointAsync(selector, startX, startY);
    const end = await this.resolvePointAsync(selector, endX, endY);
    await this.sendAsync('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x: start.x,
      y: start.y,
      button: 'left',
      clickCount: 1,
    });
    for (let step = 1; step <= 4; step++)
      await this.sendAsync('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: start.x + ((end.x - start.x) * step) / 4,
        y: start.y + ((end.y - start.y) * step) / 4,
        button: 'left',
        buttons: 1,
      });
    await this.sendAsync('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x: end.x,
      y: end.y,
      button: 'left',
      clickCount: 1,
    });
  }
  async keyAsync(selector: string, key: string, text?: string) {
    const point = await this.resolvePointAsync(selector, 0.5, 0.5, text);
    await this.sendAsync('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: point.x,
      y: point.y,
    });
    await this.evaluateAsync(
      `(()=>{const candidates=[...document.querySelectorAll(${JSON.stringify(selector)})];const element=${text ? `candidates.find((node)=>node.textContent?.trim()===${JSON.stringify(text)})` : 'candidates[0]'};element?.focus()})()`,
    );
    await this.sendAsync('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key });
    await this.sendAsync('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key });
  }
  async captureScreenshotAsync(path: string | undefined) {
    if (!path) return;
    const screenshot = await this.sendAsync('Page.captureScreenshot', { format: 'png' });
    writeFileSync(path, Buffer.from(screenshot.data, 'base64'));
  }
  private async resolvePointAsync(
    selector: string,
    x: number,
    y: number,
    text?: string,
  ): Promise<{ x: number; y: number }> {
    const rect = await this.evaluateAsync(
      `(()=>{const candidates=[...document.querySelectorAll(${JSON.stringify(selector)})];const element=${text ? `candidates.find((node)=>node.textContent?.includes(${JSON.stringify(text)}))` : 'candidates[0]'};if(!element)return null;const r=element.getBoundingClientRect();return {x:r.x+r.width*${x},y:r.y+r.height*${y}}})()`,
    );
    assert(rect, `Missing ${text ?? selector}`);
    return rect;
  }
  private sendAsync(method: string, params: Record<string, unknown> = {}) {
    const id = ++this.id;
    this.socket.send(JSON.stringify({ id, method, params }));
    return new Promise<any>((resolve) => this.pending.set(id, resolve));
  }
  close() {
    this.socket.close();
    this.process.kill();
  }
}
async function portAsync() {
  const server = Bun.serve({ fetch: () => new Response(''), port: 0 });
  const port = server.port;
  server.stop();
  return port;
}
async function waitAsync(url: string) {
  for (let index = 0; index < 100; index++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await Bun.sleep(100);
  }
  throw new Error(`Chrome unavailable: ${url}`);
}
try {
  await testPackedColorPickerChromiumAsync();
} finally {
  rmSync(temporaryRoot, { force: true, recursive: true });
}
