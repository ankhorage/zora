import { beforeEach, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface CapturedInput {
  readonly trailingAccessoryWidth?: number;
  readonly value?: string;
}

const presses = new Map<string, { disabled?: boolean; onPress?: () => void }>();
const inputs: CapturedInput[] = [];

await mock.module('react-native', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('@ankhorage/surface/geometry-hooks', () => ({
  useInteractionTarget: () => ({ floor: 24, modality: 'unknown', size: 48 }),
}));
await mock.module('@ankhorage/surface/icon', () => ({
  Icon: ({ name }: { readonly name: string }) => <i data-icon={name} />,
}));
await mock.module('@ankhorage/surface/text-input', () => ({
  TextInput: (
    props: CapturedInput & {
      readonly leadingAccessory?: React.ReactNode;
      readonly trailingAccessory?: React.ReactNode;
    },
  ) => {
    inputs.push(props);
    return (
      <div>
        {props.leadingAccessory}
        <input readOnly value={props.value ?? ''} />
        {props.trailingAccessory}
      </div>
    );
  },
}));
await mock.module('../../../../button/public', () => ({
  IconButton: (props: { label: string; disabled?: boolean; onPress?: () => void }) => {
    presses.set(props.label, props);
    return <button aria-label={props.label} />;
  },
}));
await mock.module('../../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({
    theme: {
      radii: { m: 8 },
      semantics: { content: { muted: 'muted' } },
      spacing: { m: 16, s: 8, sm: 12, xs: 4 },
      typography: {
        fonts: { italic: {}, normal: {} },
        sizes: { m: 16, s: 14 },
        weights: { medium: '500', regular: '400' },
      },
    },
  }),
}));

const { TextInput } = await import('./TextInput');
const { SearchInput } = await import('../../../search-input/adapters/inbound/SearchInput');

beforeEach(() => {
  presses.clear();
  inputs.length = 0;
});

test('reserves the clear slot and offers clearing only for a nonempty value', () => {
  const empty = renderToStaticMarkup(<TextInput clearable value="" />);
  const filled = renderToStaticMarkup(<TextInput clearable value="Acme" />);

  expect(empty).not.toContain('<button');
  expect(filled).toContain('aria-label="Clear input"');
  expect(inputs.map((input) => input.trailingAccessoryWidth)).toEqual([48, 48]);
});

test('emits the empty value before reporting the clear', () => {
  const calls: string[] = [];
  renderToStaticMarkup(
    <TextInput
      clearable
      defaultValue="Acme"
      onChangeText={(value) => calls.push(`change:${value}`)}
      onClear={() => calls.push('clear')}
    />,
  );

  presses.get('Clear input')?.onPress?.();
  expect(calls).toEqual(['change:', 'clear']);
});

test('keeps disabled, read-only, and passive inputs uncleared', () => {
  const onClear = mock(() => undefined);
  for (const props of [{ disabled: true }, { readOnly: true }, { interactionPolicy: 'passive' }]) {
    renderToStaticMarkup(
      <TextInput {...(props as object)} clearable value="a" onClear={onClear} />,
    );
    presses.get('Clear input')?.onPress?.();
  }

  expect(onClear).not.toHaveBeenCalled();
});

test('places a consumer action beside the clear action', () => {
  const markup = renderToStaticMarkup(
    <TextInput
      clearable
      leadingIcon={{ name: 'mail' }}
      trailingAction={{ icon: { name: 'eye' }, label: 'Reveal', onPress: () => undefined }}
      value="a"
    />,
  );

  expect(markup.indexOf('data-icon="mail"')).toBeLessThan(markup.indexOf('<input'));
  expect(markup.indexOf('Reveal')).toBeLessThan(markup.indexOf('Clear input'));
  expect(inputs[0]?.trailingAccessoryWidth).toBe(96);
});

test('composes SearchInput from the shared clear behavior', () => {
  const calls: string[] = [];
  renderToStaticMarkup(
    <SearchInput
      value="Acme"
      onClear={() => calls.push('clear')}
      onValueChange={(value) => calls.push(`change:${value}`)}
    />,
  );

  presses.get('Clear search')?.onPress?.();
  expect(calls).toEqual(['change:', 'clear']);
});
