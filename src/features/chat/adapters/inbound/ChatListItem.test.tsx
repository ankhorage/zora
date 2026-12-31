import { describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/runtime';
import { chatListItemMeta } from '../../chatListItemMeta';

import type { ChatListItem as ChatListItemComponent } from './ChatListItem';

describe('ChatListItem', () => {
  test('is registered as a public ZORA pattern', () => {
    expect(chatListItemMeta.name).toBe('ChatListItem');
    expect(chatListItemMeta.category).toBe('pattern');
    expect(chatListItemMeta.directManifestNode).toBe(true);
  });

  test('keeps chat content and accessibility state in the shared row', async () => {
    const root = join(import.meta.dir, '../../../../../web-dist');
    const { ChatListItem } = (await import(
      pathToFileURL(join(root, 'components/chat-list-item/index.js')).href
    )) as { ChatListItem: typeof ChatListItemComponent };
    const { ZoraProvider } = (await import(
      pathToFileURL(join(root, 'runtime/ZoraProvider.js')).href
    )) as { ZoraProvider: typeof ZoraProviderComponent };
    const html = renderToStaticMarkup(
      <ZoraProvider mode="light">
        <ChatListItem
          selected
          unread
          accessibilityLabel="Unread conversation with Ada"
          preview="See you soon"
          timestamp="09:30"
          title="Ada"
          unreadCount={2}
          onPress={() => undefined}
        />
      </ZoraProvider>,
    );

    expect(html).toContain('Unread conversation with Ada');
    expect(html).toContain('role="button"');
    expect(html).toContain('See you soon');
    expect(html).toContain('09:30');
    expect(html).toContain('>2<');
  });
});
