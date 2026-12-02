import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { expect, test } from 'bun:test';
import { Window } from 'happy-dom';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { Link as LinkComponent } from './adapters/inbound/Link';

const webDistRoot = join(import.meta.dir, '../../../web-dist');

/*** Loads the generated public Link artifact and its shared ZORA theme runtime. */
async function loadLink() {
  const [linkModule, themeModule] = await Promise.all([
    import(pathToFileURL(join(webDistRoot, 'components/link/index.js')).href) as Promise<{
      Link: typeof LinkComponent;
    }>,
    import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href) as Promise<{
      ZoraProvider: React.ComponentType<{ children?: React.ReactNode; mode: 'dark' | 'light' }>;
    }>,
  ]);
  return { Link: linkModule.Link, ZoraProvider: themeModule.ZoraProvider };
}

test('renders a semantic web anchor that retains navigation, download, and secure new-tab semantics', async () => {
  const { Link, ZoraProvider } = await loadLink();
  const browser = new Window();

  try {
    browser.document.body.innerHTML = renderToStaticMarkup(
      <ZoraProvider mode="light">
        <Link download href="/documents/guide.pdf" target="_blank">
          Download guide
        </Link>
      </ZoraProvider>,
    );
    const link = browser.document.querySelector('a');

    expect(link?.getAttribute('href')).toBe('/documents/guide.pdf');
    expect(link?.hasAttribute('download')).toBe(true);
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(link?.textContent).toBe('Download guide');
  } finally {
    browser.close();
  }
});
