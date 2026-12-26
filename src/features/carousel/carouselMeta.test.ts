import { expect, test } from 'bun:test';

import { ZORA_COMPONENT_META } from '../registry/componentMeta';

test('Carousel exposes keyed UiNode slides and normalized scalar selection events', () => {
  const carousel = ZORA_COMPONENT_META.Carousel;

  expect(carousel.directManifestNode).toBe(true);
  expect(carousel.allowedChildren).toEqual(carousel.slots?.children?.allowedChildren);
  expect(carousel.props.index).toMatchObject({ category: 'Selection', type: 'number' });
  expect(carousel.props.presentation).toMatchObject({
    default: 'slide',
    enum: ['slide', 'card-pile'],
    type: 'enum',
  });
  expect(carousel.props.showArrows).toMatchObject({ default: true, type: 'boolean' });
  expect(carousel.events?.indexChange).toEqual({
    label: 'Selection change',
    eventType: 'carousel.indexChange',
    description:
      'Emitted when an arrow, indicator, or horizontal swipe selects a zero-based slide index.',
    payloadFields: [{ label: 'Index', path: 'value', type: 'number' }],
  });
  expect(carousel.bindings?.events?.indexChange?.payload).toEqual({
    eventType: 'carousel.indexChange',
    fields: [{ label: 'Index', path: 'value', type: 'number' }],
  });
});
