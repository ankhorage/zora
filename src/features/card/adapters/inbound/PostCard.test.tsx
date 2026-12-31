import { describe, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { postCardMeta } from '../../postCardMeta';

interface ChildrenProps {
  children?: React.ReactNode;
}

await mock.module('../../../image/public', () => ({
  Image: ({ source, accessibilityLabel }: { source: unknown; accessibilityLabel?: string }) => (
    <img alt={accessibilityLabel} data-source={String(source)} />
  ),
}));

await mock.module('../../../avatar/public', () => ({
  Avatar: () => <div />,
}));

await mock.module('../../../button/public', () => ({
  Button: ({ children }: ChildrenProps) => <button>{children}</button>,
}));

await mock.module('../../../layout/public', () => ({
  Divider: () => <hr />,
  View: ({ children }: ChildrenProps) => <div>{children}</div>,
}));

await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));

await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme: { semantics: { neutral: { surface: 'surface' } } } }),
}));

await mock.module('../../../typography/public', () => ({
  Text: ({ children }: ChildrenProps) => <p>{children}</p>,
}));

await mock.module('../../public', () => ({
  Card: ({ children }: ChildrenProps) => <article>{children}</article>,
}));

const { PostCard } = await import('./PostCard');

describe('PostCard', () => {
  test('is registered as a public ZORA pattern', () => {
    expect(postCardMeta.name).toBe('PostCard');
    expect(postCardMeta.category).toBe('pattern');
    expect(postCardMeta.directManifestNode).toBe(true);
  });

  test('describes canonical media and avatar authoring', () => {
    const [, , avatar] = postCardMeta.props.author.fields;
    const [source] = avatar.schema.fields;

    expect(postCardMeta.slots.media.allowedChildren).toEqual(['Image', 'Video']);
    expect(postCardMeta.props.author.type).toBe('object');
    expect(avatar.key).toBe('avatar');
    expect(source).toMatchObject({
      key: 'source',
      schema: { type: 'media', mediaKinds: ['image'] },
    });
    expect(postCardMeta.props.contentOrder).toMatchObject({
      enum: ['textFirst', 'mediaFirst'],
      default: 'textFirst',
    });
  });

  test.each([
    ['textFirst', true],
    ['mediaFirst', false],
  ] as const)('renders %s content in the requested order', (contentOrder, textBeforeMedia) => {
    const markup = renderToStaticMarkup(
      <PostCard
        author={{ name: 'Ada Lovelace' }}
        contentOrder={contentOrder}
        media={{ children: <span data-kind="media">Media</span> }}
        text={<span data-kind="text">Text</span>}
      />,
    );

    expect(markup.indexOf('data-kind="text"') < markup.indexOf('data-kind="media"')).toBe(
      textBeforeMedia,
    );
  });
});
