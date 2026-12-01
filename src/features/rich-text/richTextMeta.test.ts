import { describe, expect, test } from 'bun:test';

import { richTextMeta } from './richTextMeta';

describe('RichText authoring metadata', () => {
  test('uses upstream history and suppresses editor and link interactions while passive', async () => {
    const [clientSource, nativeSource, webSource] = await Promise.all([
      Bun.file('src/features/rich-text/adapters/inbound/RichTextClient.tsx').text(),
      Bun.file('src/features/rich-text/adapters/inbound/RichText.tsx').text(),
      Bun.file('src/features/rich-text/adapters/inbound/RichText.web.tsx').text(),
    ]);

    expect(nativeSource).toContain('upstream TipTap history keyboard shortcuts');
    expect(nativeSource).toContain('platform text-control history');
    expect(nativeSource).toContain('programmatic undo or redo controls');
    expect(webSource).toContain("await import('./RichTextClient')");
    expect(clientSource).toContain("from '../../utils/sanitizeRichTextHtml'");
    expect(clientSource).toContain(
      'const sanitizedHtml = React.useMemo(() => sanitizeRichTextHtml(html), [html]);',
    );
    expect(clientSource).toContain(
      'const nextHtml = sanitizeRichTextHtml(event.nativeEvent.value);',
    );
    expect(clientSource).toContain("const passive = interactionPolicy === 'passive';");
    expect(clientSource).toContain('editable={canEdit}');
    expect(clientSource).toContain('selectable={!passive}');
    expect(clientSource).toContain(
      'onLinkPress={onLinkPress === undefined || passive ? undefined : handleLinkPress}',
    );
  });

  test('describes the serializable HTML component contract and host-owned events', () => {
    expect(richTextMeta.directManifestNode).toBe(true);
    expect(richTextMeta.allowedChildren).toEqual([]);
    expect(richTextMeta.blueprint.defaultProps).toEqual({
      html: '<p>Rich text</p>',
      editable: false,
    });
    expect(richTextMeta.props.html).toMatchObject({
      type: 'string',
      authoring: { authority: 'instance' },
    });
    expect(richTextMeta.events.changeHtml).toMatchObject({
      eventType: 'richText.changeHtml',
      payloadFields: [{ path: 'html', type: 'string', label: 'HTML' }],
    });
    expect(richTextMeta.events.linkPress).toMatchObject({
      eventType: 'richText.linkPress',
      payloadFields: [{ path: 'url', type: 'string', label: 'URL' }],
    });
  });
});
