import { assert } from './assert';

/*** Assert that a Chromium acceptance session completed without browser-side diagnostics. */
export function assertChromeDiagnostics(
  session: Pick<
    { readonly consoleErrors: readonly string[]; readonly exceptions: readonly string[] },
    'consoleErrors' | 'exceptions'
  >,
): void {
  assert(session.exceptions.length === 0, `Chromium exceptions: ${session.exceptions.join('\n')}`);
  assert(
    session.consoleErrors.length === 0,
    `Chromium console errors: ${session.consoleErrors.join('\n')}`,
  );
}
