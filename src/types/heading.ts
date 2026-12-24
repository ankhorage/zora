import type React from 'react';
import type { AccessibilityRole, StyleProp, TextStyle } from 'react-native';

import type { Responsive } from '@ankhorage/surface';
import type { ViewProps as SurfaceViewProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraColorValue, ZoraEmphasis } from './theme';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export type HeadingColor = ZoraColorValue;
export type HeadingEmphasis = ZoraEmphasis;

export type HeadingAlign = NonNullable<TextStyle['textAlign']>;

export type HeadingWeight = 'bold' | 'medium' | 'regular' | 'semiBold';

export interface HeadingProps extends ZoraBaseProps {
  accessibilityHint?: string;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  align?: Responsive<HeadingAlign>;
  children?: React.ReactNode;
  color?: Responsive<HeadingColor>;
  ellipsizeMode?: 'clip' | 'head' | 'middle' | 'tail';
  emphasis?: Responsive<HeadingEmphasis>;
  i18nKey?: string;
  italic?: boolean;
  level?: HeadingLevel;
  nativeID?: string;
  numberOfLines?: number;
  selectable?: boolean;
  /** Internal authoring selection decoration applied to the heading host. */
  selectionDecoration?: SurfaceViewProps['selectionDecoration'];
  size?: Responsive<HeadingSize>;
  style?: StyleProp<TextStyle>;
  text?: string;
  weight?: Responsive<HeadingWeight>;
}
