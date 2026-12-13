import { describe, expect, test } from 'bun:test';

import type { PressableProps } from '../../types/pressable';
import { ZORA_COMPONENT_META } from '../registry/componentMeta';

describe('Pressable', () => {
  test('exports the canonical themed Surface pressable with every supported feedback mode', async () => {
    const props: PressableProps = {
      feedback: 'ripple',
      onLongPress: () => undefined,
      onPress: () => undefined,
    };
    const publicSource = await Bun.file('src/features/pressable/public.ts').text();

    expect(publicSource).toContain("export { Pressable } from './adapters/inbound/Pressable';");
    expect(props.feedback).toBe('ripple');
    expect(['auto', 'opacity', 'highlight', 'ripple', 'none']).toEqual(
      ZORA_COMPONENT_META.Pressable.props.feedback?.enum,
    );
  });

  test('declares only Surface-supported normalized press event bindings', () => {
    const pressable = ZORA_COMPONENT_META.Pressable;

    expect(pressable.events).toEqual({
      press: {
        label: 'Press',
        eventType: 'pressable.press',
        description: 'Emitted when the press action runs.',
        payloadFields: [],
      },
      longPress: {
        label: 'Long press',
        eventType: 'pressable.longPress',
        description: 'Emitted when the long press action runs.',
        payloadFields: [],
      },
    });
    expect(pressable.bindings?.events).toEqual({
      press: { label: 'Press', payload: { eventType: 'pressable.press', fields: [] } },
      longPress: { label: 'Long press', payload: { eventType: 'pressable.longPress', fields: [] } },
    });
  });
});
