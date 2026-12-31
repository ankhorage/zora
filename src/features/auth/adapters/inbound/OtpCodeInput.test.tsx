import { afterAll, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const inputs: { readonly maxLength?: number; readonly value?: string }[] = [];

await mock.module('react-native', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('@ankhorage/surface/geometry', () => ({
  resolveControlSize: () => ({ minHeight: 40 }),
}));
await mock.module('../../../form/text-input/public', () => ({
  TextInput: (props: { readonly maxLength?: number; readonly value?: string }) => {
    inputs.push(props);
    return <input readOnly value={props.value ?? ''} />;
  },
}));
await mock.module('../../../layout/public', () => ({
  Grid: ({ children, cols }: React.PropsWithChildren<{ readonly cols: number }>) => (
    <div data-cols={cols}>{children}</div>
  ),
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({
    theme: { colors: { error: 'red' }, semantics: { border: { default: 'a', focus: 'b' } } },
  }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { OtpCodeInput } = await import('./OtpCodeInput');

afterAll(() => mock.restore());

test('mirrors one input value into the configured number of slots', () => {
  inputs.length = 0;
  const markup = renderToStaticMarkup(<OtpCodeInput length={4} maxLength={4} value="12" />);

  expect(inputs).toHaveLength(1);
  expect(inputs[0]).toMatchObject({ maxLength: 4, value: '12' });
  expect(markup).toContain('data-cols="4"');
  expect(markup.match(/<span>[^<]*<\/span>/g)).toEqual([
    '<span>1</span>',
    '<span>2</span>',
    '<span></span>',
    '<span></span>',
  ]);
});

test('masks slot digits for secure entry', () => {
  const markup = renderToStaticMarkup(<OtpCodeInput secureTextEntry length={2} value="12" />);

  expect(markup.match(/<span>•<\/span>/g)).toHaveLength(2);
  expect(markup).not.toContain('<span>1</span>');
});
