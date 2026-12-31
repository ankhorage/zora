import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const browser = new Window();
const globals = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
const previousGlobals = globals.map(
  (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
);
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('./SelectField', () => ({
  SelectField: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));
await mock.module('./SelectTrigger', () => ({
  SelectTrigger: ({ onPress, onClear }: { onPress: () => void; onClear?: () => void }) => (
    <>
      <button aria-label="Open" onClick={onPress} />
      {onClear ? <button aria-label="Clear" onClick={onClear} /> : null}
    </>
  ),
}));
await mock.module('./SelectSearchInput', () => ({
  SelectSearchInput: ({ props }: { props: { searchable?: boolean } }) =>
    props.searchable ? <input aria-label="Search options" /> : null,
}));
await mock.module('./SelectOptionRow', () => ({
  SelectOptionRow: ({
    onSelect,
    option,
  }: {
    option: { label: string; value: string };
    onSelect: (value: string) => void;
  }) => <button aria-label={option.label} onClick={() => onSelect(option.value)} />,
}));

const { SelectInline } = await import('./SelectInline');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

test('searches, chooses and clears in place without opening a second overlay', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const values: (string | undefined)[] = [];
  const run = (work: () => void) =>
    act(() => {
      work();
      return Promise.resolve();
    });
  const press = (label: string) =>
    run(() => host.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)?.click());

  await run(() =>
    root.render(
      <SelectInline
        props={{
          clearable: true,
          onValueChange: (value: string | undefined) => values.push(value),
          options: [{ label: 'Alpha', value: 'alpha' }],
          searchable: true,
        }}
      />,
    ),
  );

  await press('Open');
  expect(host.querySelector('[aria-label="Search options"]')).not.toBeNull();
  await press('Alpha');
  expect(values).toEqual(['alpha']);
  expect(host.querySelector('[aria-label="Alpha"]')).toBeNull();

  await press('Clear');
  expect(values).toEqual(['alpha', undefined]);
  await run(() => root.unmount());
});
