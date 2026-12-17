import { expect, test } from 'bun:test';

import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

import { ZORA_COMPONENT_META } from '.';

test('CallToActionButton and PaletteIconButton retain Button metadata contracts', () => {
  const { Button, CallToActionButton, PaletteIconButton } = ZORA_COMPONENT_META;

  expect(Button.props.orientation?.enum).toEqual(['horizontal', 'vertical']);
  expect(Button.props.leadingIcon).toMatchObject({ type: 'object' });
  expect(CallToActionButton.props.orientation).toEqual(Button.props.orientation);
  expect(PaletteIconButton.props.iconName).toMatchObject({ type: 'string' });
  expect(PaletteIconButton.events?.press.eventType).toBe('button.press');
  expect(CallToActionButton.events?.press.eventType).toBe('button.press');
  const lists = Object.values<ZoraComponentMeta>(ZORA_COMPONENT_META).flatMap((meta) => [
    meta.allowedChildren,
    ...Object.values(meta.slots ?? {}).map((slot) => slot.allowedChildren ?? []),
  ]);
  const allows = (list: readonly string[]) =>
    ['CallToActionButton', 'PaletteIconButton'].every((component) => list.includes(component));

  expect(lists.filter((list) => list.includes('Button') && !allows(list))).toEqual([]);
  expect(allows(CONTAINER_ALLOWED_CHILDREN)).toBe(true);
  expect(CallToActionButton.events?.press).toEqual(Button.events?.press);
  expect(PaletteIconButton.events?.press).toEqual(Button.events?.press);
});
