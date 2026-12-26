import { beforeEach, describe, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { createTheme, resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { ProgressRingGradient } from '../../../../types/progress';
import { ZORA_COMPONENT_META } from '../../../registry/componentMeta';
import { resolveProgressRingGeometry } from '../../utils/resolveProgressRingGeometry';

const segmentPaints: string[] = [];

const mode = { harmony: 'analogous', primaryColor: '#3366ff' } as const;
const generated = { strategy: 'generated' } as const;
const theme = createTheme(
  {
    id: 'ring',
    name: 'Ring',
    light: mode,
    dark: mode,
    colors: {
      definitions: { green: '#ffffff', teal: '#000000' },
      mapping: { light: generated, dark: generated },
    },
  },
  'light',
);
const teal = { color: 'teal', step: 500 } as const;
const green = { color: 'green', step: 500 } as const;
const tealPaint = resolveSurfaceColor(theme, teal).base;
const greenPaint = resolveSurfaceColor(theme, green).base;

await mock.module('react-native', () => ({
  StyleSheet: { create: <T,>(styles: T) => styles },
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../layout/public', () => ({
  View: ({ children, style }: React.PropsWithChildren<{ style?: object }>) => {
    if (style && 'backgroundColor' in style) segmentPaints.push(String(style.backgroundColor));
    return <div>{children}</div>;
  },
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { ProgressRing } = await import('./ProgressRing');

/*** Render the ring and return the paint of each filled segment in clockwise order. */
function paintRing(props: React.ComponentProps<typeof ProgressRing>): string[] {
  segmentPaints.length = 0;
  renderToStaticMarkup(<ProgressRing {...props} />);
  return [...segmentPaints];
}

/*** Count the segments the ring geometry fills at the default size. */
function filledSegments(fraction: number): number {
  return resolveProgressRingGeometry({ fraction, size: 120, thickness: 10 }).filledSegmentCount;
}

/*** Read the red channel, which is enough to order a black-to-white ramp. */
function level(paint: string | undefined): number {
  return Number(/\d+/.exec(paint ?? '')?.[0]);
}

beforeEach(() => {
  segmentPaints.length = 0;
});

describe('ProgressRing fill', () => {
  test('keeps the solid color when no gradient is authored', () => {
    const primary = resolveSurfaceColor(theme, 'primary').base;

    expect(paintRing({ value: 78 })).toEqual(
      Array.from({ length: filledSegments(0.78) }, () => primary),
    );
    expect(new Set(paintRing({ value: 78, color: teal }))).toEqual(new Set([tealPaint]));
  });

  test('runs theme-resolved stops continuously along the filled arc', () => {
    expect([tealPaint, greenPaint]).toEqual(['#000000', '#ffffff']);

    for (const value of [40, 78, 100]) {
      const paints = paintRing({ value, gradient: { colors: [teal, green] } });
      const levels = paints.map(level);

      expect(paints).toHaveLength(filledSegments(value / 100));
      expect(levels[0]).toBe(0);
      expect(levels.at(-1)).toBe(255);
      expect(levels).toEqual([...levels].sort((a, b) => a - b));
    }
  });

  test('places stops at their authored locations', () => {
    const paints = paintRing({
      value: 100,
      gradient: { colors: [teal, green, teal], locations: [0, 0.25, 1] },
    });
    const peak = paints.map(level).indexOf(Math.max(...paints.map(level)));

    expect(Math.abs(peak / (paints.length - 1) - 0.25)).toBeLessThan(0.01);
  });

  test('resolves semantic roles and paints nothing at zero', () => {
    const gradient: ProgressRingGradient = { colors: ['success', 'primary'] };

    expect(paintRing({ value: 0, gradient })).toEqual([]);
    expect(paintRing({ value: 100, gradient })).toHaveLength(filledSegments(1));
    expect(new Set(paintRing({ value: 100, gradient })).size).toBeGreaterThan(2);
  });

  test('keeps the solid color for a malformed manifest gradient', () => {
    const solid = paintRing({ value: 50 });
    const malformed: unknown[] = [
      null,
      { colors: [teal] },
      { colors: [teal, '#00ff00'] },
      { colors: [teal, green], locations: [0] },
      { colors: [teal, green], locations: [0.8, 0.2] },
      { colors: [teal, green], locations: [0, 2] },
    ];

    for (const gradient of malformed) {
      expect(paintRing({ value: 50, gradient: gradient as ProgressRingGradient })).toEqual(solid);
    }
  });

  test('is authorable and bindable as a serializable manifest value', () => {
    const meta = ZORA_COMPONENT_META.ProgressRing;
    const gradient: ProgressRingGradient = { colors: [teal, 'success'], locations: [0, 1] };
    const serialized = JSON.parse(JSON.stringify(gradient)) as ProgressRingGradient;

    expect(meta.props.gradient).toMatchObject({
      type: 'object',
      fields: [{ key: 'colors', required: true }, { key: 'locations' }],
    });
    expect(meta.bindings?.props?.gradient?.value.type).toBe('object');
    expect(paintRing({ value: 78, gradient: serialized })).toEqual(
      paintRing({ value: 78, gradient }),
    );
  });
});
