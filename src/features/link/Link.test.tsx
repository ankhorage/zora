import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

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
      ZoraProvider: React.ComponentType<{ mode: 'dark' | 'light'; children?: React.ReactNode }>;
    }>,
  ]);
  return { Link: linkModule.Link, ZoraProvider: themeModule.ZoraProvider };
}

test('renders named and unnamed semantic downloads without changing navigation semantics', async () => {
  const { Link, ZoraProvider } = await loadLink();
  const browser = new Window();

  try {
    browser.document.body.innerHTML = renderToStaticMarkup(
      <ZoraProvider mode="light">
        <>
          <Link
            download
            downloadFilename="be-individual-guide.pdf"
            href="/documents/guide.pdf"
            target="_blank"
          >
            Download guide
          </Link>
          <Link download href="/documents/untitled.pdf">
            Download untitled document
          </Link>
          <Link href="/journal">Read journal</Link>
        </>
      </ZoraProvider>,
    );
    const [namedDownload, unnamedDownload, navigation] = browser.document.querySelectorAll('a');

    expect(namedDownload?.getAttribute('href')).toBe('/documents/guide.pdf');
    expect(namedDownload?.getAttribute('download')).toBe('be-individual-guide.pdf');
    expect(namedDownload?.getAttribute('target')).toBe('_blank');
    expect(namedDownload?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(namedDownload?.textContent).toBe('Download guide');
    expect(unnamedDownload?.hasAttribute('download')).toBe(true);
    expect(unnamedDownload?.getAttribute('download')).toBe('');
    expect(unnamedDownload?.getAttribute('href')).toBe('/documents/untitled.pdf');
    expect(navigation?.hasAttribute('download')).toBe(false);
    expect(navigation?.getAttribute('href')).toBe('/journal');
  } finally {
    browser.close();
  }
});
