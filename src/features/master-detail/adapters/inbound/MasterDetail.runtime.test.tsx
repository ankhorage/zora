import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { UiNode } from '@ankhorage/contracts';

const runtimeEnvironment: { breakpoint: 'base' | 'md' } = { breakpoint: 'md' };

await mock.module('@ankhorage/surface', () => ({
  Divider: () => <hr />,
  Grid: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ScrollView: ({
    children,
    flex,
    minHeight,
    testID,
  }: React.PropsWithChildren<{
    readonly flex?: number;
    readonly minHeight?: number;
    readonly testID?: string;
  }>) => (
    <div data-flex={flex} data-min-height={minHeight} data-scroll={testID}>
      {children}
    </div>
  ),
  ThemeScope: ({ children }: React.PropsWithChildren) => children,
  View: ({
    children,
    flex,
    minHeight,
    minWidth,
    selectionDecoration,
    testID,
  }: React.PropsWithChildren<{
    readonly flex?: number;
    readonly minHeight?: number;
    readonly minWidth?: number;
    readonly selectionDecoration?: { readonly selected: boolean };
    readonly testID?: string;
  }>) => (
    <div
      data-flex={flex}
      data-min-height={minHeight}
      data-min-width={minWidth}
      data-selection={selectionDecoration?.selected ? 'selected' : undefined}
      data-view={testID}
    >
      {children}
    </div>
  ),
  useBreakpoint: () => runtimeEnvironment.breakpoint,
}));

await mock.module('@ankhorage/surface/divider', () => ({
  Divider: () => <hr />,
}));

await mock.module('@ankhorage/surface/grid', () => ({
  Grid: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('@ankhorage/surface/scroll-view', () => ({
  ScrollView: ({
    children,
    flex,
    minHeight,
    testID,
  }: React.PropsWithChildren<{
    readonly flex?: number;
    readonly minHeight?: number;
    readonly testID?: string;
  }>) => (
    <div data-flex={flex} data-min-height={minHeight} data-scroll={testID}>
      {children}
    </div>
  ),
}));

await mock.module('@ankhorage/surface/view', () => ({
  View: ({
    children,
    flex,
    minHeight,
    minWidth,
    selectionDecoration,
    testID,
  }: React.PropsWithChildren<{
    readonly flex?: number;
    readonly minHeight?: number;
    readonly minWidth?: number;
    readonly selectionDecoration?: { readonly selected: boolean };
    readonly testID?: string;
  }>) => (
    <div
      data-flex={flex}
      data-min-height={minHeight}
      data-min-width={minWidth}
      data-selection={selectionDecoration?.selected ? 'selected' : undefined}
      data-view={testID}
    >
      {children}
    </div>
  ),
}));

await mock.module('@ankhorage/surface/use-breakpoint', () => ({
  useBreakpoint: () => runtimeEnvironment.breakpoint,
}));

await mock.module('react-native', () => ({
  Platform: { OS: 'web' },
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('@ankhorage/surface/geometry-hooks', () => ({
  useContainerBreakpoint: () => ({
    breakpoint: runtimeEnvironment.breakpoint,
    onLayout: () => undefined,
    width: undefined,
  }),
}));
await mock.module('@ankhorage/surface/use-responsive-runtime', () => ({
  useResponsiveRuntime: () => ({ breakpoint: runtimeEnvironment.breakpoint, width: 1024 }),
}));
await mock.module('@ankhorage/surface/use-theme', () => ({
  useTheme: () => ({ theme: { spacing: { l: 24, m: 16, xl: 32 } } }),
}));

const [{ RuntimeRenderer }, { MasterDetail }, { Screen }] = await Promise.all([
  import('@ankhorage/runtime'),
  import('./MasterDetail'),
  import('../../../layout/adapters/inbound/Screen'),
]);

const workspaceNode = {
  id: 'screen',
  type: 'Screen',
  props: { scroll: false, testID: 'screen' },
  children: [
    {
      id: 'workspace',
      type: 'MasterDetail',
      props: { activePane: 'master', masterWidth: 30, testID: 'workspace' },
      children: [
        { id: 'master', type: 'Text', props: { children: 'Master content' } },
        { id: 'detail', type: 'Text', props: { children: 'Detail content' } },
      ],
    },
  ],
} as const satisfies UiNode;

/*** Renders the serializable Runtime UiNode through the ZORA presentation boundary. */
function renderWorkspace(node: UiNode): string {
  return renderToStaticMarkup(
    <RuntimeRenderer
      isRoot
      node={node}
      registry={{
        MasterDetail,
        Screen,
        Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
      }}
    />,
  );
}

test('renders both serializable MasterDetail children through RuntimeRenderer in a bounded 30/70 Screen', () => {
  runtimeEnvironment.breakpoint = 'md';
  const markup = renderWorkspace(workspaceNode);

  expect(markup).toContain('Master content');
  expect(markup).toContain('Detail content');
  expect(markup).toContain('data-flex="30"');
  expect(markup).toContain('data-flex="70"');
  expect(markup).toContain('data-scroll="workspace-master"');
  expect(markup).toContain('data-scroll="workspace-detail"');
  expect(markup.match(/data-scroll=/gu)).toHaveLength(2);
  expect(markup).toContain('data-min-height="0"');
  expect(markup).toContain('data-view="screen"');
  expect(markup).toContain('data-min-width="0"');
});

for (const [masterWidth, detailWidth] of [
  [60, 40],
  [65, 35],
] as const) {
  test(`renders both serializable MasterDetail children in a bounded ${masterWidth}/${detailWidth} Screen`, () => {
    runtimeEnvironment.breakpoint = 'md';
    const markup = renderWorkspace({
      ...workspaceNode,
      children: [
        {
          ...workspaceNode.children[0],
          props: { ...workspaceNode.children[0].props, masterWidth },
        },
      ],
    });

    expect(markup).toContain('Master content');
    expect(markup).toContain('Detail content');
    expect(markup).toContain(`data-flex="${masterWidth}"`);
    expect(markup).toContain(`data-flex="${detailWidth}"`);
  });
}

test('projects the same Runtime children through host-owned compact pane state', () => {
  runtimeEnvironment.breakpoint = 'base';
  const markup = renderWorkspace({
    ...workspaceNode,
    children: [
      {
        ...workspaceNode.children[0],
        props: { ...workspaceNode.children[0].props, activePane: 'detail' },
      },
    ],
  });

  expect(markup).not.toContain('Master content');
  expect(markup).toContain('Detail content');
  expect(markup).toContain('data-scroll="workspace-detail"');
  expect(markup).not.toContain('data-scroll="workspace-master"');
});

test('renders non-scrolling bounded panes when masterScroll and detailScroll are false', () => {
  runtimeEnvironment.breakpoint = 'md';
  const markup = renderWorkspace({
    ...workspaceNode,
    children: [
      {
        ...workspaceNode.children[0],
        props: { ...workspaceNode.children[0].props, masterScroll: false, detailScroll: false },
      },
    ],
  });

  expect(markup).toContain('Master content');
  expect(markup).toContain('Detail content');
  expect(markup).not.toContain('data-scroll="workspace-master"');
  expect(markup).not.toContain('data-scroll="workspace-detail"');
  expect(markup).toContain('data-view="workspace-master"');
  expect(markup).toContain('data-view="workspace-detail"');
});

test('keeps the compact detail pane bounded without scrolling', () => {
  runtimeEnvironment.breakpoint = 'base';
  const markup = renderWorkspace({
    ...workspaceNode,
    children: [
      {
        ...workspaceNode.children[0],
        props: { ...workspaceNode.children[0].props, activePane: 'detail', detailScroll: false },
      },
    ],
  });

  expect(markup).not.toContain('Master content');
  expect(markup).toContain('Detail content');
  expect(markup).toContain('data-view="workspace-detail"');
  expect(markup).not.toContain('data-scroll="workspace-detail"');
});

test('attaches selection to Screen content and the bounded MasterDetail host without changing panes', () => {
  runtimeEnvironment.breakpoint = 'md';
  const selectionDecoration = { onPress: () => undefined, selected: true };
  const markup = renderToStaticMarkup(
    <Screen scroll={false} selectionDecoration={selectionDecoration} testID="screen">
      <MasterDetail selectionDecoration={selectionDecoration} testID="workspace">
        <span>Master content</span>
        <span>Detail content</span>
      </MasterDetail>
    </Screen>,
  );

  expect(markup).toContain('data-selection="selected" data-view="screen"');
  expect(markup).toContain('data-selection="selected" data-view="workspace"');
  expect(markup.match(/data-selection="selected"/gu)).toHaveLength(2);
  expect(markup).toContain('data-min-height="0"');
  expect(markup).toContain('data-scroll="workspace-master"');
  expect(markup).toContain('data-scroll="workspace-detail"');
});
