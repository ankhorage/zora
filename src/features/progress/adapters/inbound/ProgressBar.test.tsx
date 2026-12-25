import { describe, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { progressBarMeta } from '../../progressBarMeta';

const renderedStyles: object[] = [];

await mock.module('../../../layout/public', () => ({
  View: ({ children, style }: React.PropsWithChildren<{ style?: object }>) => {
    if (style !== undefined) renderedStyles.push(style);
    return <div>{children}</div>;
  },
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({
    theme: {
      semantics: {
        action: { primary: { base: '#0066cc', onSolidText: '#ffffff' } },
        neutral: { divider: '#cccccc', surface: '#eeeeee' },
      },
      typography: { sizes: { s: 14 } },
    },
  }),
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
});
