import React from 'react';
import { View as NativeView, useWindowDimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import type { LineChartProps } from '../../../../types/chart';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { GridLineOverlay, GridRuler } from '../../../grid-rulers/public';
import { GridView } from '../../../grid-view/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';
import { resolveLineChartGeometry } from '../../application/resolveLineChartGeometry';

const DEFAULT_HEIGHT = 240;
const DEFAULT_WIDTH = 320;
const MINIMUM_WIDTH = 240;
const RULER_THICKNESS = 32;

/*** Renders a serializable numeric or time-series line with optional area fill on the shared GridView geometry. */
export const LineChart = withZoraThemeScope(LineChartInner);

/*** Composes fixed chart axes, rulers, grid guides, and SVG world-layer series presentation. */
function LineChartInner({
  area = false,
  data,
  height = DEFAULT_HEIGHT,
  interactionPolicy,
  testID,
  width: requestedWidth,
  xAxisLabel = 'X axis',
  yAxisLabel = 'Y axis',
}: LineChartProps) {
  const { width: windowWidth } = useWindowDimensions();
  const geometry = React.useMemo(() => resolveLineChartGeometry(data), [data]);
  const width = requestedWidth ?? Math.max(MINIMUM_WIDTH, windowWidth || DEFAULT_WIDTH);
  const plotWidth = Math.max(1, width - RULER_THICKNESS);
  const plotHeight = Math.max(1, height - RULER_THICKNESS);
  const viewport = React.useMemo(
    () => ({
      height: plotHeight,
      offsetX: geometry.x.min,
      offsetY: 0,
      pixelsPerUnitX: plotWidth / (geometry.x.max - geometry.x.min),
      pixelsPerUnitY: plotHeight / (geometry.y.max - geometry.y.min),
      width: plotWidth,
    }),
    [geometry, plotHeight, plotWidth],
  );
  const world = React.useMemo(
    () => ({
      height: geometry.y.max - geometry.y.min,
      width: geometry.x.max - geometry.x.min,
      x: geometry.x.min,
      y: 0,
    }),
    [geometry],
  );
  const renderWorldLayer = React.useCallback(
    (layer: GridWorldLayerContext) => (
      <LineChartSeries area={area} geometry={geometry} layer={layer} />
    ),
    [area, geometry],
  );

  return (
    <View
      accessibilityLabel={`${xAxisLabel} by ${yAxisLabel} line chart`}
      style={{ height, width }}
      testID={testID}
    >
      <View direction="row" style={{ height: plotHeight, width }}>
        <NativeView style={{ height: plotHeight, position: 'relative', width: RULER_THICKNESS }}>
          <GridRuler
            accessibilityLabel={yAxisLabel}
            axis="y"
            formatLabel={(tick) => formatAxisValue(geometry.y.max - tick.position)}
            testID={testID === undefined ? undefined : `${testID}-y-ruler`}
            thickness={RULER_THICKNESS}
            tickSource={{ kind: 'ticks', specification: { minPixelSpacing: 48, mode: 'adaptive' } }}
            viewport={viewport}
          />
        </NativeView>
        <NativeView style={{ height: plotHeight, position: 'relative', width: plotWidth }}>
          <GridView
            contentHeight={world.height}
            contentWidth={world.width}
            height={plotHeight}
            interactionPolicy={interactionPolicy}
            items={[]}
            renderItem={() => null}
            renderWorldLayer={renderWorldLayer}
            testID={testID === undefined ? undefined : `${testID}-grid`}
            viewport={viewport}
            viewportConstraints={{ world }}
            viewportControls="hidden"
            viewportInteraction="locked"
            width={plotWidth}
          />
          <GridLineOverlay
            accessibilityLabel={`${xAxisLabel} and ${yAxisLabel} grid`}
            testID={testID === undefined ? undefined : `${testID}-grid-lines`}
            viewport={viewport}
            xTickSource={{
              kind: 'ticks',
              specification: { minPixelSpacing: 64, mode: 'adaptive' },
            }}
            yTickSource={{
              kind: 'ticks',
              specification: { minPixelSpacing: 48, mode: 'adaptive' },
            }}
          />
        </NativeView>
      </View>
      <View direction="row" style={{ height: RULER_THICKNESS, width }}>
        <Text
          accessibilityLabel={yAxisLabel}
          numberOfLines={1}
          style={{ width: RULER_THICKNESS }}
          variant="caption"
        >
          {yAxisLabel}
        </Text>
        <NativeView style={{ height: RULER_THICKNESS, position: 'relative', width: plotWidth }}>
          <GridRuler
            accessibilityLabel={xAxisLabel}
            axis="x"
            formatLabel={(tick) => formatAxisValue(tick.position)}
            position="end"
            testID={testID === undefined ? undefined : `${testID}-x-ruler`}
            thickness={RULER_THICKNESS}
            tickSource={{ kind: 'ticks', specification: { minPixelSpacing: 64, mode: 'adaptive' } }}
            viewport={viewport}
          />
        </NativeView>
      </View>
    </View>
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

/*** Formats finite axis values compactly without introducing locale-dependent manifest behavior. */
function formatAxisValue(value: number) {
  if (!Number.isFinite(value)) return undefined;
  return String(Number(value.toFixed(Math.abs(value) >= 1 ? 2 : 4)));
}
