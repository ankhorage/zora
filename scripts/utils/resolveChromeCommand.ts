/*** Resolve the local Chromium executable while allowing CI to provide its own browser. */
export function resolveChromeCommand(): string {
  return (
    process.env.CHROME_BIN ??
    (process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : 'google-chrome')
  );
}
