import { isRecord } from '@ankhorage/utility/object';

type JsonRecord = Record<string, unknown>;

type ChromeDevToolsProtocolOptions = Readonly<{
  readonly additionalArguments?: readonly string[];
  readonly chromeCommand: string;
  readonly debugPort: number;
  readonly enabledMethods?: readonly string[];
  readonly userDataDirectory: string;
}>;

/*** Allocate a loopback port for a Chromium DevTools Protocol endpoint. */
export async function allocateChromeDebugPortAsync(): Promise<number> {
  const server = Bun.serve({ fetch: () => new Response(''), port: 0 });
  const { port } = server;
  server.stop();
  if (port === undefined) throw new Error('Bun did not allocate a TCP port.');
  return port;
}

/*** Drive a local Chromium instance through its public DevTools Protocol endpoint. */
export class ChromeDevToolsProtocol {
  readonly consoleErrors: string[] = [];
  readonly exceptions: string[] = [];
  private nextId = 1;
  private readonly pending = new Map<
    number,
    { reject(error: Error): void; resolve(value: unknown): void }
  >();

  constructor(
    private readonly process: ReturnType<typeof Bun.spawn>,
    private readonly socket: WebSocket,
  ) {
    socket.onmessage = (event) => this.handleMessage(event.data);
  }

  /*** Create a specialized protocol session while preserving its concrete methods. */
  static async createSessionAsync<T extends ChromeDevToolsProtocol>(
    this: new (process: ReturnType<typeof Bun.spawn>, socket: WebSocket) => T,
    options: ChromeDevToolsProtocolOptions,
  ): Promise<T> {
    return createChromeDevToolsProtocolAsync(
      options,
      (process, socket) => new this(process, socket),
    );
  }

  /*** Enable the common DevTools domains after a session connects. */
  async enableAsync(
    methods: readonly string[] = ['Page.enable', 'Runtime.enable', 'Log.enable'],
  ): Promise<void> {
    await Promise.all(methods.map((method) => this.sendAsync(method)));
  }

  /*** Send a DevTools Protocol command and resolve its raw response payload. */
  async sendAsync(method: string, params?: JsonRecord): Promise<unknown> {
    const id = this.nextId++;
    const response = new Promise<unknown>((resolve, reject) =>
      this.pending.set(id, { reject, resolve }),
    );
    this.socket.send(JSON.stringify(params ? { id, method, params } : { id, method }));
    return response;
  }

  /*** Navigate the active page target. */
  async navigateAsync(url: string): Promise<void> {
    await this.sendAsync('Page.navigate', { url });
  }

  /*** Dispatch one primary-button click at a viewport coordinate. */
  async clickAtAsync(x: number, y: number): Promise<void> {
    await this.dispatchMouseAsync(x, y, 'mousePressed');
    await this.dispatchMouseAsync(x, y, 'mouseReleased');
  }

  /*** Drag from one viewport coordinate through a deterministic midpoint. */
  async dragFromAsync(x: number, y: number, deltaX: number, deltaY: number): Promise<void> {
    await this.dispatchMouseAsync(x, y, 'mousePressed');
    await this.dispatchMouseAsync(x + deltaX / 2, y + deltaY / 2, 'mouseMoved');
    await this.dispatchMouseAsync(x + deltaX, y + deltaY, 'mouseMoved');
    await this.dispatchMouseAsync(x + deltaX, y + deltaY, 'mouseReleased');
  }

  /*** Evaluate an expression and require a serializable protocol result. */
  async evaluateAsync<T>(expression: string): Promise<T> {
    const result = await this.sendAsync('Runtime.evaluate', {
      awaitPromise: true,
      expression,
      returnByValue: true,
    });
    if (!isRecord(result) || !isRecord(result.result) || !('value' in result.result))
      throw new Error(`Chrome returned no value for ${expression}.`);
    return result.result.value as T;
  }

  /*** Close the DevTools socket and terminate its local Chromium process. */
  close(): void {
    this.socket.close();
    this.process.kill();
  }

  /*** Route protocol responses and diagnostic events to the waiting command or diagnostic log. */
  private handleMessage(data: unknown): void {
    const source =
      typeof data === 'string'
        ? data
        : data instanceof ArrayBuffer
          ? Buffer.from(data).toString()
          : '';
    if (!source) return;
    const parsed: unknown = JSON.parse(source);
    if (!isRecord(parsed)) return;
    if (typeof parsed.id === 'number') {
      const pending = this.pending.get(parsed.id);
      if (!pending) return;
      this.pending.delete(parsed.id);
      if ('error' in parsed) pending.reject(new Error(JSON.stringify(parsed.error)));
      else pending.resolve(parsed.result);
      return;
    }
    const params = isRecord(parsed.params) ? parsed.params : {};
    if (parsed.method === 'Runtime.exceptionThrown')
      this.exceptions.push(JSON.stringify(params.exceptionDetails));
    if (
      parsed.method === 'Log.entryAdded' &&
      isRecord(params.entry) &&
      params.entry.level === 'error'
    )
      this.consoleErrors.push(String(params.entry.text ?? 'unknown Log error'));
    if (typeof parsed.method === 'string') this.handleNotification(parsed.method, params);
  }

  /*** Capture session-specific protocol notifications after common diagnostics are recorded. */
  protected handleNotification(_method: string, _params: JsonRecord): void {}

  /*** Send one normalized DevTools mouse event. */
  private async dispatchMouseAsync(
    x: number,
    y: number,
    type: 'mousePressed' | 'mouseMoved' | 'mouseReleased',
  ): Promise<void> {
    await this.sendAsync('Input.dispatchMouseEvent', {
      button: type === 'mouseMoved' ? 'none' : 'left',
      buttons: type === 'mouseReleased' ? 0 : 1,
      clickCount: type === 'mouseMoved' ? 0 : 1,
      type,
      x,
      y,
    });
  }
}

/*** Start Chromium, connect its blank page target, and construct a feature-specific session. */
export async function createChromeDevToolsProtocolAsync<T extends ChromeDevToolsProtocol>(
  options: ChromeDevToolsProtocolOptions,
  createSession: (process: ReturnType<typeof Bun.spawn>, socket: WebSocket) => T,
): Promise<T> {
  const process = Bun.spawn(
    [
      options.chromeCommand,
      '--headless=new',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-address=127.0.0.1',
      `--remote-debugging-port=${options.debugPort}`,
      `--user-data-dir=${options.userDataDirectory}`,
      ...(options.additionalArguments ?? []),
      'about:blank',
    ],
    { stderr: 'pipe', stdout: 'pipe' },
  );
  try {
    await waitForChromeEndpointAsync(`http://127.0.0.1:${options.debugPort}/json/version`);
    const response = await fetch(`http://127.0.0.1:${options.debugPort}/json/new?about:blank`, {
      method: 'PUT',
    });
    const target = await response.json();
    if (!response.ok || !isRecord(target) || typeof target.webSocketDebuggerUrl !== 'string')
      throw new Error('Chrome page creation failed.');
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise<void>((resolve, reject) => {
      socket.onopen = () => resolve();
      socket.onerror = () => reject(new Error('Chrome DevTools socket failed to open.'));
    });
    const session = createSession(process, socket);
    await session.enableAsync(options.enabledMethods);
    return session;
  } catch (error) {
    process.kill();
    throw error;
  }
}

/*** Wait for Chromium's loopback DevTools endpoint to become available. */
async function waitForChromeEndpointAsync(url: string): Promise<void> {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // Chromium is starting.
    }
    await Bun.sleep(25);
  }
  throw new Error(`Timed out waiting for Chrome at ${url}.`);
}
