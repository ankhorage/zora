import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('../../../button/public', () => ({
  Button: ({
    accessibilityLabel,
    children,
  }: React.PropsWithChildren<{ accessibilityLabel: string }>) => (
    <button aria-label={accessibilityLabel}>{children}</button>
  ),
}));
await mock.module('./useSelectControlSize', () => ({ useSelectControlSize: () => ({}) }));
await mock.module('./SelectFieldTrigger', () => ({
  SelectFieldTrigger: ({ accessibilityLabel }: { accessibilityLabel: string }) => (
    <button aria-label={accessibilityLabel} />
  ),
}));
await mock.module('../../../icon/public', () => ({ Icon: () => null }));
await mock.module('../../../image/public', () => ({ Image: () => null }));

const { SelectTrigger } = await import('./SelectTrigger');

test('names the trigger after the field label and the shown value', () => {
  for (const clearable of [false, true]) {
    const render = (label: string | undefined, displayLabel: string | undefined) =>
      renderToStaticMarkup(
        <SelectTrigger
          displayLabel={displayLabel}
          leadingMedia={undefined}
          props={{ clearable, label, options: [] }}
          onPress={() => undefined}
        />,
      );

    expect(render('Saved workspace', 'Nightly')).toContain('aria-label="Saved workspace, Nightly"');
    expect(render('Saved workspace', undefined)).toContain('aria-label="Saved workspace, Select"');
    expect(render(undefined, 'Nightly')).toContain('aria-label="Nightly"');
  }
});
