import { waitForHttp } from '@ankhorage/utility/http';

import { assert } from './assert';

/*** Opens a new isolated page after Chromium exposes its loopback DevTools endpoint. */
export async function openChromiumPageAsync(
  debugPort: number,
  assertValue: typeof assert = assert,
  diagnostic: 'combined' | 'separate' = 'combined',
): Promise<WebSocket> {
  const origin = `http://127.0.0.1:${debugPort}`;
  const readinessUrl = `${origin}/json/version`;
  try {
    await waitForHttp(readinessUrl, {
      intervalMs: 25,
      isReady: (response) => response.ok,
      sleep: (delayMs) => Bun.sleep(delayMs),
      timeoutMs: 30_000,
    });
  } catch {
    throw new Error(`Timed out waiting for Chrome at ${readinessUrl}.`);
  }
  const response = await fetch(`${origin}/json/new?about:blank`, { method: 'PUT' });
  if (diagnostic === 'separate')
    assertValue(response.ok, `Chrome page creation returned HTTP ${response.status}.`);
  const target = (await response.json()) as { readonly webSocketDebuggerUrl?: unknown };
  assertValue(
    response.ok && typeof target.webSocketDebuggerUrl === 'string',
    diagnostic === 'separate'
      ? 'Chrome page creation returned no debugger URL.'
      : 'Chrome page creation failed.',
  );
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise<void>((resolve, reject) => {
    socket.onopen = () => resolve();
    socket.onerror = () => reject(new Error('Chrome DevTools socket failed to open.'));
  });
  return socket;
}
