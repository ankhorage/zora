import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import type { UiComponentColorValue } from '@ankhorage/contracts';

import type { ZoraBaseProps } from './base';
import type { ViewProps } from './layout';

export type GradientColor = string;
export type GradientColors = readonly [GradientColor, GradientColor, ...GradientColor[]];
export type GradientLocations = readonly [number, number, ...number[]];

/** Authored gradient stops; swatch references are painted before they reach the host renderer. */
type GradientPaints = readonly [
  UiComponentColorValue,
  UiComponentColorValue,
  ...UiComponentColorValue[],
];

export interface GradientPoint {
  readonly x: number;
  readonly y: number;
}

export interface GradientRendererProps {
  colors: GradientColors;
  children?: React.ReactNode;
  end?: GradientPoint;
  locations?: GradientLocations;
  start?: GradientPoint;
  style?: StyleProp<ViewStyle>;
}

export type GradientRenderer = React.ComponentType<GradientRendererProps>;

export interface GradientRendererProviderProps {
  renderer: GradientRenderer;
  children?: React.ReactNode;
}

export interface GradientProps extends ZoraBaseProps {
  colors: GradientPaints;
  children?: React.ReactNode;
  end?: GradientPoint;
  height?: ViewProps['height'];
  locations?: GradientLocations;
  minHeight?: ViewProps['minHeight'];
  p?: ViewProps['p'];
  radius?: ViewProps['radius'];
  start?: GradientPoint;
  width?: ViewProps['width'];
}
