import { expect, mock, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface PressProps {
  accessibilityRole?: string;
  accessibilityState?: { checked?: boolean; disabled?: boolean };
  children?: string;
  icon?: { name: string };
  label?: string;
  leadingIcon?: { name: string };
  onPress?: () => void;
  testID?: string;
  variant?: string;
}

interface ViewProps {
  accessibilityRole?: string;
  children?: React.ReactNode;
  testID?: string;
}

const pressHandlers = new Map<string, () => void>();

/*** Records each rendered option so tests can read its state and trigger its press. */
function renderOption(kind: string, props: PressProps, text: string | undefined) {
  if (props.testID !== undefined && props.onPress) pressHandlers.set(props.testID, props.onPress);
  return (
    <button
      data-kind={kind}
      data-role={props.accessibilityRole}
      data-checked={String(props.accessibilityState?.checked)}
      data-disabled={String(props.accessibilityState?.disabled)}
      data-variant={props.variant}
      data-icon={props.icon?.name ?? props.leadingIcon?.name}
      data-id={props.testID}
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
    <div data-role={accessibilityRole} data-id={testID}>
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
  { value: 'c', label: 'Gamma', testID: 'c' },
] as const;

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

  expect(markup).toContain('<div data-role="radiogroup" data-id="mode">');
});

test('icon-only options keep selected state and use their own icon', () => {
  const markup = renderToStaticMarkup(
    <SegmentedControl items={items} presentation="icon" value="a" />,
  );

  expect(option(markup, 'a')).toContain('data-kind="icon"');
  expect(option(markup, 'a')).toContain('data-icon="home-outline"');
  expect(option(markup, 'a')).toContain('data-checked="true"');
});

test('icon presentation renders an option without icon as text, not a default icon', () => {
  const markup = renderToStaticMarkup(
    <SegmentedControl items={items} presentation="icon" value="a" />,
  );

  expect(option(markup, 'c')).toContain('data-kind="button"');
  expect(option(markup, 'c')).not.toContain('data-icon');
  expect(markup).toContain('Gamma');
});

test('icon-text presentation shows leading icons only for items that have one', () => {
  const markup = renderToStaticMarkup(
    <SegmentedControl items={items} presentation="icon-text" value="a" />,
  );

  expect(option(markup, 'b')).toContain('data-icon="star-outline"');
  expect(option(markup, 'c')).not.toContain('data-icon');
});

test('pressing another option emits its value; pressing the selected one does not', () => {
  const changes: string[] = [];
  renderToStaticMarkup(
    <SegmentedControl items={items} onValueChange={(next) => changes.push(next)} value="a" />,
  );

  pressHandlers.get('a')?.();
  pressHandlers.get('b')?.();

  expect(changes).toEqual(['b']);
});

test('disabled and passive controls never emit changes', () => {
  const changes: string[] = [];
  const onValueChange = (next: string) => changes.push(next);

  renderToStaticMarkup(
    <SegmentedControl disabled items={items} onValueChange={onValueChange} value="a" />,
  );
  pressHandlers.get('b')?.();

  renderToStaticMarkup(
    <SegmentedControl
      interactionPolicy="passive"
      items={items}
      onValueChange={onValueChange}
      value="a"
    />,
  );
  pressHandlers.get('b')?.();

  renderToStaticMarkup(
    <SegmentedControl
      items={[{ value: 'x', label: 'X', disabled: true, testID: 'x' }]}
      onValueChange={onValueChange}
      value="a"
    />,
  );
  pressHandlers.get('x')?.();

  expect(changes).toEqual([]);
});
