import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { LinkProps } from '../../../../types/link';

let pressProps: Pick<LinkProps, 'onPress'> | undefined;

await mock.module('react-native', () => ({
  Linking: { openURL: () => undefined },
  Text: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));
await mock.module('@ankhorage/surface/pressable', () => ({
  Pressable: ({ children, onPress }: React.PropsWithChildren<Pick<LinkProps, 'onPress'>>) => {
    pressProps = { onPress };
    return <>{children}</>;
  },
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <Props extends object>(Component: React.ComponentType<Props>) => Component,
}));
await mock.module('./LinkContent', () => ({
  LinkContent: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

const { Link } = await import('./Link.native');

test('passes a named download to the existing native host press contract', () => {
  const received: unknown[] = [];

  renderToStaticMarkup(
    <Link
      download
      downloadFilename="be-individual-guide.pdf"
      href="https://example.com/download"
      onPress={(event) => received.push(event)}
    >
      Download guide
    </Link>,
  );
  pressProps?.onPress?.({ download: false, href: '' });

  expect(received).toEqual([
    {
      download: true,
      downloadFilename: 'be-individual-guide.pdf',
      href: 'https://example.com/download',
      target: undefined,
    },
  ]);
});
