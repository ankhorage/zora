import { beforeEach, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface PressProps {
  accessibilityRole?: string;
  accessibilityState?: { checked?: boolean; disabled?: boolean };
  children?: string;
  icon?: { name: string };
  label?: string;
  leadingIcon?: { name: string };
  testID?: string;
  variant?: string;
  onPress?: () => void;
}

interface ViewProps {
  accessibilityRole?: string;
  children?: React.ReactNode;
  testID?: string;
}

const pressHandlers = new Map<string, () => void>();

beforeEach(() => {
  pressHandlers.clear();
});

/*** Presses a rendered option, failing when it was not rendered. */
function press(id: string) {
  const handler = pressHandlers.get(id);
  if (!handler) throw new Error(`No press handler rendered for "${id}"`);
  handler();
}

/*** Records each rendered option so tests can read its state and trigger its press. */
function renderOption(kind: string, props: PressProps, text: string | undefined) {
  if (props.testID !== undefined && props.onPress) pressHandlers.set(props.testID, props.onPress);
  return (
    <button
      data-checked={String(props.accessibilityState?.checked)}
      data-disabled={String(props.accessibilityState?.disabled)}
      data-icon={props.icon?.name ?? props.leadingIcon?.name}
      data-id={props.testID}
      data-kind={kind}
      data-role={props.accessibilityRole}
      data-variant={props.variant}
    >
      {text}
    </button>
  );
}

await mock.module('../../../button/public', () => ({
  ActionGroup: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  Button: (props: PressProps) => renderOption('button', props, props.children),
  IconButton: (props: PressProps) => renderOption('icon', props, props.label),
}));

await mock.module('../../../layout/public', () => ({
  View: ({ accessibilityRole, children, testID }: ViewProps) => (
    <div data-id={testID} data-role={accessibilityRole}>
      {children}
    </div>
  ),
}));

await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));

const { SegmentedControl } = await import('./SegmentedControl');

const items = [
  { value: 'a', label: 'Alpha', icon: { name: 'home-outline' } as const, testID: 'a' },
  { value: 'b', label: 'Beta', icon: { name: 'star-outline' } as const, testID: 'b' },
  { label: 'Gamma', testID: 'c', value: 'c' },
] as const;

const iconItems = items.slice(0, 2);

/*** Returns the rendered option markup for one test id. */
function option(markup: string, id: string) {
  return new RegExp(`<button[^>]*data-id="${id}"[^>]*>`).exec(markup)?.[0] ?? '';
}

test.each(['text', 'icon', 'icon-text'] as const)(
  'marks only the controlled value as selected in %s presentation',
  (presentation) => {
    const markup = renderToStaticMarkup(
      <SegmentedControl items={items} presentation={presentation} value="b" />,
    );

    expect(option(markup, 'b')).toContain('data-checked="true"');
    expect(option(markup, 'b')).toContain('data-role="radio"');
    expect(option(markup, 'b')).toContain('data-variant="solid"');
    expect(option(markup, 'a')).toContain('data-checked="false"');
    expect(option(markup, 'a')).toContain('data-variant="outline"');
  },
);

test('exposes the options as one radiogroup that owns the testID', () => {
  const markup = renderToStaticMarkup(<SegmentedControl items={items} testID="mode" value="a" />);

  expect(markup).toContain('<div data-id="mode" data-role="radiogroup">');
});

test('icon presentation renders every option as an icon button when all have icons', () => {
  const markup = renderToStaticMarkup(
    <SegmentedControl items={iconItems} presentation="icon" value="a" />,
  );

  expect(option(markup, 'a')).toContain('data-kind="icon"');
  expect(option(markup, 'a')).toContain('data-icon="home-outline"');
  expect(option(markup, 'a')).toContain('data-checked="true"');
  expect(option(markup, 'b')).toContain('data-kind="icon"');
});

test.each(['icon', 'icon-text'] as const)(
  '%s presentation falls back to text for the whole group when an item lacks an icon',
  (presentation) => {
    const markup = renderToStaticMarkup(
      <SegmentedControl items={items} presentation={presentation} value="a" />,
    );

    for (const id of ['a', 'b', 'c']) {
      expect(option(markup, id)).toContain('data-kind="button"');
      expect(option(markup, id)).not.toContain('data-icon');
    }
  },
);

test('icon-text presentation shows leading icons on every option when all have icons', () => {
  const markup = renderToStaticMarkup(
    <SegmentedControl items={iconItems} presentation="icon-text" value="a" />,
  );

  expect(option(markup, 'a')).toContain('data-icon="home-outline"');
  expect(option(markup, 'b')).toContain('data-icon="star-outline"');
});

test('pressing another option emits its value; pressing the selected one does not', () => {
  const changes: string[] = [];
  renderToStaticMarkup(
    <SegmentedControl items={items} value="a" onValueChange={(next) => changes.push(next)} />,
  );

  press('a');
  press('b');

  expect(changes).toEqual(['b']);
});

test('disabled and passive controls never emit changes', () => {
  const changes: string[] = [];
  const onValueChange = (next: string) => changes.push(next);

  renderToStaticMarkup(
    <SegmentedControl disabled items={items} value="a" onValueChange={onValueChange} />,
  );
  press('b');

  pressHandlers.clear();
  renderToStaticMarkup(
    <SegmentedControl
      interactionPolicy="passive"
      items={items}
      value="a"
      onValueChange={onValueChange}
    />,
  );
  press('b');

  pressHandlers.clear();
  renderToStaticMarkup(
    <SegmentedControl
      items={[{ value: 'x', label: 'X', disabled: true, testID: 'x' }]}
      value="a"
      onValueChange={onValueChange}
    />,
  );
  press('x');

  expect(changes).toEqual([]);
});
