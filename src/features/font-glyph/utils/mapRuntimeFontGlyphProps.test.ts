import { expect, test } from 'bun:test';

import { mapRuntimeFontGlyphProps } from './mapRuntimeFontGlyphProps';

const font = {
  asset: {
    id: 'brand-icons',
    kind: 'font',
    name: 'Brand icons',
    source: { kind: 'url', url: 'https://assets.example.test/brand-icons.woff2' },
  },
  kind: 'font',
  payload: 'https://assets.example.test/brand-icons.woff2',
  reference: { mediaId: 'brand-icons' },
} as const;

const observation = {
  color: '#2c1749',
  fontFamily: 'Brand Icons',
  fontSize: '18px',
  fontStyle: 'normal',
  fontWeight: '400',
  pseudo: '::before',
  sourceRef: 'button::before',
  stateId: 'default',
  viewportId: 'desktop',
} as const;

test('maps the Runtime-resolved font, observed glyph, and explicit observation without choosing one', () => {
  expect(
    mapRuntimeFontGlyphProps({ font, glyph: '\ue001', observation, interactionPolicy: 'active' }),
  ).toEqual({ font, glyph: '\ue001', observation, testID: undefined });
});

test('does not create a font substitute when Runtime has not resolved the verified font asset', () => {
  expect(
    mapRuntimeFontGlyphProps({ glyph: '\ue001', observation, interactionPolicy: 'active' }),
  ).toBeNull();
});
