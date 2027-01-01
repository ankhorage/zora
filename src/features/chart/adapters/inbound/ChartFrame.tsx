import React from 'react';
import { View as NativeView, useWindowDimensions } from 'react-native';

import type { GridAxisTick } from '@ankhorage/grid-view';

import type { ZoraBaseProps } from '../../../../types/base';
import type { GridRulerTickSource } from '../../../../types/grid-rulers';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { GridLineOverlay, GridRuler } from '../../../grid-rulers/public';
import { GridView } from '../../../grid-view/public';
import { View } from '../../../layout/public';
import { Text } from '../../../typography/public';

const DEFAULT_WIDTH = 320;
const MINIMUM_WIDTH = 240;
const RULER_THICKNESS = 32;
const NUMERIC_X_TICKS: GridRulerTickSource = {
  kind: 'ticks',
  specification: { minPixelSpacing: 64, mode: 'adaptive' },
};

/*** Composes the locked viewport, axis rulers, grid guides and axis labels shared by ZORA charts. */
export function ChartFrame({
  accessibilityLabel,
  height,
  interactionPolicy,
  renderSeries,
  testID,
  width: requestedWidth,
  x,
  xAxisLabel,
  xGridLines = true,
  xTicks,
  y,
  yAxisLabel,
}: ChartFrameProps) {
  const { width: windowWidth } = useWindowDimensions();
  const width = requestedWidth ?? Math.max(MINIMUM_WIDTH, windowWidth || DEFAULT_WIDTH);
  const plotWidth = Math.max(1, width - RULER_THICKNESS);
  const plotHeight = Math.max(1, height - RULER_THICKNESS);
  const viewport = React.useMemo(
    () => ({
      height: plotHeight,
      offsetX: x.min,
      offsetY: 0,
      pixelsPerUnitX: plotWidth / (x.max - x.min),
      pixelsPerUnitY: plotHeight / (y.max - y.min),
      width: plotWidth,
    }),
    [plotHeight, plotWidth, x.max, x.min, y.max, y.min],
  );
  const world = React.useMemo(
    () => ({ height: y.max - y.min, width: x.max - x.min, x: x.min, y: 0 }),
    [x.max, x.min, y.max, y.min],
  );
  const xAxis = xTicks?.(viewport.pixelsPerUnitX) ?? {
    formatLabel: (tick: GridAxisTick) => formatAxisValue(tick.position),
    tickSource: NUMERIC_X_TICKS,
  };

  return (
    <View accessibilityLabel={accessibilityLabel} style={{ height, width }} testID={testID}>
      <View direction="row" style={{ height: plotHeight, width }}>
        <NativeView style={{ height: plotHeight, position: 'relative', width: RULER_THICKNESS }}>
          <GridRuler
            accessibilityLabel={yAxisLabel}
            axis="y"
            formatLabel={(tick) => formatAxisValue(y.max - tick.position)}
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
            renderWorldLayer={renderSeries}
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
            xTickSource={xGridLines ? NUMERIC_X_TICKS : undefined}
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
            formatLabel={xAxis.formatLabel}
            position="end"
            testID={testID === undefined ? undefined : `${testID}-x-ruler`}
            thickness={RULER_THICKNESS}
            tickSource={xAxis.tickSource}
            viewport={viewport}
          />
        </NativeView>
      </View>
    </View>
  );
}

interface ChartAxisRange {
  readonly max: number;
  readonly min: number;
}

interface ChartFrameProps {
  readonly accessibilityLabel: string;
  readonly height: number;
  readonly x: ChartAxisRange;
  readonly xAxisLabel: string;
  readonly y: ChartAxisRange;
  readonly yAxisLabel: string;
  readonly interactionPolicy?: ZoraBaseProps['interactionPolicy'];
  readonly testID?: string;
  readonly width?: number;
  /** Vertical grid lines; categorical axes turn them off. */
  readonly xGridLines?: boolean;
  readonly renderSeries: (layer: GridWorldLayerContext) => React.ReactNode;
  /** Replaces the numeric x ruler, given the pixels covered by one world unit. */
  readonly xTicks?: (pixelsPerUnit: number) => {
    readonly tickSource: GridRulerTickSource;
    readonly formatLabel: (tick: GridAxisTick) => string | undefined;
  };
}

/*** Formats finite axis values compactly without introducing locale-dependent manifest behavior. */
function formatAxisValue(value: number) {
  if (!Number.isFinite(value)) return undefined;
  return String(Number(value.toFixed(Math.abs(value) >= 1 ? 2 : 4)));
}
