import { describe, expect, test } from 'bun:test';

import { richTextMeta } from './richTextMeta';

describe('RichText authoring metadata', () => {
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
