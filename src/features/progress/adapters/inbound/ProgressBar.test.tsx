import { describe, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { createTheme } from '@ankhorage/surface/theme';

import { progressBarMeta } from '../../progressBarMeta';

const renderedStyles: object[] = [];
const renderedPaints: object[] = [];
const animatedFills: object[] = [];

const swatchMode = { harmony: 'analogous', primaryColor: '#3366ff' } as const;
const generated = { strategy: 'generated' } as const;
const swatchTheme = createTheme(
  {
    id: 'progress',
    name: 'Progress',
    light: swatchMode,
    dark: swatchMode,
    colors: {
      definitions: { brand: '#d9333a', track: '#eeeeee' },
      mapping: { light: generated, dark: generated },
    },
  },
  'light',
);
const stubTheme = {
  semantics: {
    action: { primary: { base: '#0066cc', onSolidText: '#ffffff', softBg: '#ddeeff' } },
    neutral: { divider: '#cccccc', surface: '#eeeeee' },
  },
  typography: { sizes: { s: 14 } },
};
const activeTheme: { current: unknown } = { current: stubTheme };

await mock.module('../../../layout/public', () => ({
  View: ({
    bg,
    borderColor,
    children,
    style,
  }: React.PropsWithChildren<{ bg?: string; borderColor?: string; style?: object }>) => {
    if (style !== undefined) renderedStyles.push(style);
    if (bg !== undefined) renderedPaints.push({ bg, borderColor });
    return <div>{children}</div>;
  },
}));
await mock.module('./AnimatedProgressBarFill', () => ({
  AnimatedProgressBarFill: ({ children, ...props }: React.PropsWithChildren<object>) => {
    animatedFills.push(props);
    return <div>{children}</div>;
  },
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme: activeTheme.current }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children, style }: React.PropsWithChildren<{ style?: object }>) => {
    if (style !== undefined) renderedStyles.push(style);
    return <span>{children}</span>;
  },
}));

const { ProgressBar } = await import('./ProgressBar');

/*** Render the ProgressBar through its isolated presentation boundary. */
function renderProgressBar(props: React.ComponentProps<typeof ProgressBar>): string {
  return renderToStaticMarkup(<ProgressBar {...props} />);
}

describe('ProgressBar public contract', () => {
  test('keeps the progress indicator a manifest leaf while exposing its fill label contract', () => {
    expect(progressBarMeta.directManifestNode).toBe(true);
    expect(progressBarMeta.allowedChildren).toEqual([]);
    expect(progressBarMeta.props.label).toMatchObject({ category: 'Content', type: 'string' });
    expect(progressBarMeta.props.labelPlacement).toMatchObject({
      default: 'inside',
      enum: ['inside'],
      type: 'enum',
    });
  });

  test('renders a defined label inside the progress fill without changing unlabeled output', () => {
    const labeled = renderProgressBar({ label: '68%', labelPlacement: 'inside', value: 68 });
    const unlabeled = renderProgressBar({ value: 68 });

    expect(labeled).toContain('68%');
    expect(unlabeled).not.toContain('68%');
  });

  test('keeps the unlabeled bar heights and fill layout', () => {
    for (const [size, height] of [
      ['s', 4],
      ['m', 6],
      ['l', 8],
    ] as const) {
      renderedStyles.length = 0;
      renderProgressBar({ size, value: 68 });

      expect(renderedStyles).toEqual([
        { height, overflow: 'hidden' },
        { height: '100%', width: '68%' },
      ]);
    }
  });

  test('gives a labeled bar a minimum height and the on-solid label color', () => {
    renderedStyles.length = 0;
    renderProgressBar({ label: '68%', value: 68 });

    expect(renderedStyles).toEqual([
      { minHeight: 20, overflow: 'hidden' },
      { flexGrow: 1, width: '68%' },
      { color: '#ffffff' },
    ]);
  });

  test('delegates the fill width to the transition only when animated', () => {
    animatedFills.length = 0;
    renderProgressBar({ value: 68 });
    expect(animatedFills).toEqual([]);

    renderedStyles.length = 0;
    renderProgressBar({ animated: true, label: '68%', value: 68 });

    expect(animatedFills).toEqual([{ fraction: 0.68, style: { flexGrow: 1 } }]);
    expect(renderedStyles).toContainEqual({ flexGrow: 1, width: '100%' });
  });

  test('keeps the neutral track by default and paints a role track with its soft background', () => {
    renderedPaints.length = 0;
    renderProgressBar({ value: 68 });
    renderProgressBar({ trackColor: 'primary', value: 68 });

    expect(renderedPaints).toEqual([
      { bg: '#eeeeee', borderColor: '#cccccc' },
      { bg: '#0066cc', borderColor: undefined },
      { bg: '#ddeeff', borderColor: '#ddeeff' },
      { bg: '#0066cc', borderColor: undefined },
    ]);
  });

  test('paints exact swatch fill and track with a white label', () => {
    activeTheme.current = swatchTheme;
    renderedPaints.length = 0;
    renderedStyles.length = 0;
    renderProgressBar({
      color: { color: 'brand', step: 500 },
      label: '68%',
      trackColor: { color: 'track', step: 500 },
      value: 68,
    });
    activeTheme.current = stubTheme;

    expect(renderedPaints).toEqual([
      { bg: '#eeeeee', borderColor: '#eeeeee' },
      { bg: '#d9333a', borderColor: undefined },
    ]);
    expect(renderedStyles).toContainEqual({ color: '#FFFFFF' });
  });
});
