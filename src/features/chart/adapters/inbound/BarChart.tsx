import React from 'react';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';

import type { GridAxisTick } from '@ankhorage/grid-view';

import type { BarChartProps } from '../../../../types/chart';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { resolveBarChartGeometry } from '../../application/resolveBarChartGeometry';

import { ChartFrame } from './ChartFrame';

const DEFAULT_HEIGHT = 240;
const BAR_SHARE = 0.7;
const MINIMUM_LABEL_SPACING = 40;
const VALUE_LABEL_SIZE = 10;

/*** Renders serializable categorical values as bars on the shared chart geometry. */
export const BarChart = withZoraThemeScope(BarChartInner);

/*** Composes the shared chart frame with a category axis and the SVG bar series. */
function BarChartInner({
  data,
  height = DEFAULT_HEIGHT,
  interactionPolicy,
  testID,
  width,
  xAxisLabel = 'Category',
  yAxisLabel = 'Value',
}: BarChartProps) {
  const geometry = React.useMemo(() => resolveBarChartGeometry(data), [data]);
  const renderSeries = React.useCallback(
    (layer: GridWorldLayerContext) => <BarChartSeries geometry={geometry} layer={layer} />,
    [geometry],
  );
  const values = geometry.bars.map((bar) => `${bar.label} ${bar.value}`).join(', ');

  return (
    <ChartFrame
      accessibilityLabel={`${xAxisLabel} by ${yAxisLabel} bar chart${values ? `: ${values}` : ''}`}
      height={height}
      interactionPolicy={interactionPolicy}
      renderSeries={renderSeries}
      testID={testID}
      width={width}
      x={geometry.x}
      xAxisLabel={xAxisLabel}
      xGridLines={false}
      xTicks={(pixelsPerCategory) => {
        // Narrow slots label every n-th category so neighbouring labels do not overlap.
        const step = Math.max(1, Math.ceil(MINIMUM_LABEL_SPACING / pixelsPerCategory));
        return {
          formatLabel: (tick: GridAxisTick) =>
            tick.position % step === 0 ? (geometry.bars[tick.position]?.label ?? '') : '',
          tickSource: {
            categories: geometry.bars.map((_, index) => ({
              id: String(index),
              size: 1,
              start: index,
            })),
            kind: 'categories',
          },
        };
      }}
      y={geometry.y}
      yAxisLabel={yAxisLabel}
    />
  );
}

/*** Renders bars from the zero baseline in GridView world-layer pixels. */
function BarChartSeries({
  geometry,
  layer,
}: {
  readonly geometry: ReturnType<typeof resolveBarChartGeometry>;
  readonly layer: GridWorldLayerContext;
}) {
  const { theme } = useZoraTheme();
  const hasHighlight = geometry.bars.some((bar) => bar.highlighted);
  const toPixelY = (value: number) =>
    layer.origin.y + (geometry.y.max - value) * layer.pixelsPerUnitY;
  const baseline = toPixelY(0);
  const barWidth = BAR_SHARE * layer.pixelsPerUnitX;

  return (
    <Svg height={layer.height} pointerEvents="none" width={layer.width}>
      {geometry.bars.map((bar, index) => {
        const left = layer.origin.x + (index + (1 - BAR_SHARE) / 2) * layer.pixelsPerUnitX;
        const end = toPixelY(bar.value);
        const muted = hasHighlight && !bar.highlighted;
        // The value sits past the bar end and stays inside the plot.
        const labelY = Math.min(
          layer.height - 2,
          Math.max(VALUE_LABEL_SIZE, bar.value < 0 ? end + VALUE_LABEL_SIZE : end - 2),
        );
        return (
          <React.Fragment key={index}>
            <Rect
              fill={
                muted ? theme.semantics.action.primary.softBg : theme.semantics.action.primary.base
              }
              height={Math.abs(baseline - end)}
              width={barWidth}
              x={left}
              y={Math.min(baseline, end)}
            />
            {bar.highlighted ? (
              <SvgText
                fill={theme.semantics.content.default}
                fontSize={VALUE_LABEL_SIZE}
                textAnchor="middle"
                x={left + barWidth / 2}
                y={labelY}
              >
                {bar.value}
              </SvgText>
            ) : null}
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
