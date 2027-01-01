import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import type { LineChartProps } from '../../../../types/chart';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { resolveLineChartGeometry } from '../../application/resolveLineChartGeometry';

import { ChartFrame } from './ChartFrame';

const DEFAULT_HEIGHT = 240;

/*** Renders a serializable numeric or time-series line with optional area fill on the shared GridView geometry. */
export const LineChart = withZoraThemeScope(LineChartInner);

/*** Composes the shared chart frame with the SVG world-layer line series. */
function LineChartInner({
  area = false,
  data,
  height = DEFAULT_HEIGHT,
  interactionPolicy,
  testID,
  width,
  xAxisLabel = 'X axis',
  yAxisLabel = 'Y axis',
}: LineChartProps) {
  const geometry = React.useMemo(() => resolveLineChartGeometry(data), [data]);
  const renderSeries = React.useCallback(
    (layer: GridWorldLayerContext) => (
      <LineChartSeries area={area} geometry={geometry} layer={layer} />
    ),
    [area, geometry],
  );

  return (
    <ChartFrame
      accessibilityLabel={`${xAxisLabel} by ${yAxisLabel} line chart`}
      height={height}
      interactionPolicy={interactionPolicy}
      renderSeries={renderSeries}
      testID={testID}
      width={width}
      x={geometry.x}
      xAxisLabel={xAxisLabel}
      y={geometry.y}
      yAxisLabel={yAxisLabel}
    />
  );
}

/*** Renders the line, optional baseline fill, and visible point markers in GridView world-layer pixels. */
function LineChartSeries({
  area,
  geometry,
  layer,
}: {
  readonly area: boolean;
  readonly geometry: ReturnType<typeof resolveLineChartGeometry>;
  readonly layer: GridWorldLayerContext;
}) {
  const { theme } = useZoraTheme();
  const points = geometry.points.map((point) => ({
    x: layer.origin.x + point.x * layer.pixelsPerUnitX,
    y: layer.origin.y + (geometry.y.max - point.y) * layer.pixelsPerUnitY,
  }));
  const linePath = createLinePath(points);
  const areaPath = area ? createAreaPath(points, layer.origin.y + layer.height) : undefined;

  return (
    <Svg height={layer.height} pointerEvents="none" width={layer.width}>
      {areaPath === undefined ? null : (
        <Path d={areaPath} fill={theme.semantics.action.primary.softBg} opacity={0.7} />
      )}
      {linePath === undefined ? null : (
        <Path
          d={linePath}
          fill="none"
          stroke={theme.semantics.action.primary.base}
          strokeWidth={2}
        />
      )}
      {points.map((point, index) => (
        <Circle
          cx={point.x}
          cy={point.y}
          fill={theme.semantics.surface.default}
          key={`${point.x}-${point.y}-${index}`}
          r={3}
          stroke={theme.semantics.action.primary.base}
          strokeWidth={2}
        />
      ))}
    </Svg>
  );
}

/*** Builds an SVG polyline command only when at least two finite observations can form a line. */
function createLinePath(points: readonly { readonly x: number; readonly y: number }[]) {
  if (points.length < 2) return undefined;
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
}

/*** Closes a finite SVG line against the chart baseline for optional area presentation. */
function createAreaPath(
  points: readonly { readonly x: number; readonly y: number }[],
  baseline: number,
) {
  const linePath = createLinePath(points);
  if (linePath === undefined) return undefined;
  const [first] = points;
  const last = points.at(-1);
  return first === undefined || last === undefined
    ? undefined
    : `${linePath} L ${last.x} ${baseline} L ${first.x} ${baseline} Z`;
}
