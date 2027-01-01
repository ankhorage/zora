import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { CheckboxGroupProps } from '../../types/checkbox';
import type { ChipGroupProps } from '../../types/chip-group';
import type { RadioGroupProps } from '../../types/radio';

const webDistRoot = join(import.meta.dir, '../../../web-dist');

function load(path: string) {
  return import(pathToFileURL(join(webDistRoot, path)).href);
}

/*** Mount elements in an isolated DOM and expose click and key interactions by test id. */
async function withDom(
  run: (dom: {
    click: (testID: string) => void;
    find: (testID: string) => HTMLElement;
    keyDown: (testID: string, key: string) => void;
    render: (element: React.ReactElement) => void;
  }) => Promise<void> | void,
) {
  const browser = new Window();
  const keys = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    Node: browser.Node,
    document: browser.document,
    navigator: browser.navigator,
    window: browser,
  });
  const { ZoraProvider } = (await load('components/zora-provider/ZoraProvider.js')) as {
    ZoraProvider: React.ComponentType<{ children: React.ReactNode }>;
  };
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const find = (testID: string) => {
    const element = host.querySelector<HTMLElement>(`[data-testid="${testID}"]`);
    if (element === null) throw new Error(`Missing ${testID}`);
    return element;
  };
  try {
    await run({
      click: (testID) => act(() => find(testID).click()),
      find,
      keyDown: (testID, key) =>
        act(() => {
          const event = new browser.KeyboardEvent('keydown', { bubbles: true, key });
          find(testID).dispatchEvent(event as unknown as Event);
        }),
      render: (element) => act(() => root.render(<ZoraProvider>{element}</ZoraProvider>)),
    });
  } finally {
    act(() => root.unmount());
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
    await browser.happyDOM.close();
  }
}

const items = [
  { label: 'A', testID: 'a', value: 'a' },
  { label: 'B', testID: 'b', value: 'b' },
];

test('ChipGroup keeps single reselection and multiple toggle callbacks', async () => {
  const { ChipGroup } = (await load('components/chip-group/ChipGroup.js')) as {
    ChipGroup: React.ComponentType<ChipGroupProps>;
  };
  await withDom(({ click, render }) => {
    const single: string[] = [];
    render(<ChipGroup items={items} value="a" onValueChange={(next) => single.push(next)} />);
    click('a');
    click('b');
    expect(single).toEqual(['a', 'b']);

    const multiple: string[][] = [];
    render(
      <ChipGroup
        multiple
        items={items}
        value={['a']}
        onValueChange={(next) => multiple.push(next)}
      />,
    );
    click('b');
    click('a');
    expect(multiple).toEqual([['a', 'b'], []]);

    const passive: string[] = [];
    render(
      <ChipGroup
        interactionPolicy="passive"
        items={items}
        value="a"
        onValueChange={(next) => passive.push(next)}
      />,
    );
    click('a');
    click('b');
    expect(passive).toEqual([]);
  });
});

test('CheckboxGroup reports ordered membership and keeps values without an option', async () => {
  const { CheckboxGroup } = (await load('components/checkbox-group/CheckboxGroup.js')) as {
    CheckboxGroup: React.ComponentType<CheckboxGroupProps<string>>;
  };
  await withDom(({ click, render }) => {
    const changes: string[][] = [];
    const group = (props: Partial<CheckboxGroupProps<string>>) => (
      <CheckboxGroup
        options={items}
        value={['hidden', 'a']}
        onValueChange={(next) => changes.push(next)}
        {...props}
      />
    );
    render(group({}));
    click('b');
    click('a');
    expect(changes).toEqual([['hidden', 'a', 'b'], ['hidden']]);

    for (const inert of [
      { disabled: true },
      { readOnly: true },
      { interactionPolicy: 'passive' as const },
    ]) {
      render(group(inert));
      click('a');
    }
    expect(changes).toHaveLength(2);
  });
});

test('RadioGroup owns uncontrolled state and ignores repeated presses', async () => {
  const { RadioGroup } = (await load('components/radio-group/RadioGroup.js')) as {
    RadioGroup: React.ComponentType<RadioGroupProps<string>>;
  };
  await withDom(({ click, find, render }) => {
    const changes: string[] = [];
    render(
      <RadioGroup defaultValue="a" options={items} onValueChange={(next) => changes.push(next)} />,
    );
    click('a');
    click('b');
    click('b');
    expect(changes).toEqual(['b']);
    expect(find('b').getAttribute('aria-checked')).toBe('true');
    expect(find('a').getAttribute('aria-checked')).toBe('false');
  });
});

test('RadioGroup card grid keeps option order and wrapping keyboard navigation', async () => {
  const { RadioGroup } = (await load('components/radio-group/RadioGroup.js')) as {
    RadioGroup: React.ComponentType<RadioGroupProps<string>>;
  };
  const options = [
    ...items,
    { disabled: true, label: 'C', testID: 'c', value: 'c' },
    { label: 'D', testID: 'd', value: 'd' },
  ];
  await withDom(({ find, keyDown, render }) => {
    const changes: string[] = [];
    render(
      <RadioGroup
        columns={2}
        options={options}
        presentation="card"
        testID="group"
        value="b"
        onValueChange={(next) => changes.push(next)}
      />,
    );
    const radios = [...find('group').querySelectorAll('[role="radio"]')];
    expect(radios.map((radio) => radio.getAttribute('data-testid'))).toEqual(['a', 'b', 'c', 'd']);

    keyDown('b', 'ArrowRight');
    expect(document.activeElement).toBe(find('d'));
    keyDown('a', 'ArrowRight');
    keyDown('a', 'ArrowLeft');
    expect(changes).toEqual(['d', 'b', 'd']);
  });
});
