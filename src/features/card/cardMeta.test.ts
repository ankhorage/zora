import { describe, expect, test } from 'bun:test';

import { RELATIVE_WIDTH_PROPS, RESPONSIVE_FLEX_GAP_PROPS } from '../layout/constants';

import { cardMeta } from './cardMeta';

describe('cardMeta layout contract', () => {
  test('exposes the canonical responsive size and flex props', () => {
    expect(cardMeta.props.width).toEqual(RELATIVE_WIDTH_PROPS.width);
    expect(cardMeta.props.minWidth).toEqual(RELATIVE_WIDTH_PROPS.minWidth);
    expect(cardMeta.props.maxWidth).toEqual(RELATIVE_WIDTH_PROPS.maxWidth);
    expect(cardMeta.props.flex).toEqual(RESPONSIVE_FLEX_GAP_PROPS.flex);
  });

  test('keeps the explicit background and themed padding and radius props', () => {
    expect(cardMeta.props.bg.type).toBe('color');
    expect(cardMeta.props.padding.type).toBe('spacing');
    expect(cardMeta.props.radius.type).toBe('radius');
  });
});
