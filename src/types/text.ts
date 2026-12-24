import type React from 'react';
import type {
  AccessibilityRole,
  TextProps as ReactNativeTextProps,
  StyleProp,
  TextStyle,
} from 'react-native';

import type { Responsive } from '@ankhorage/surface';
import type { ViewProps as SurfaceViewProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraColorValue, ZoraEmphasis } from './theme';

export type TextVariant = 'body' | 'bodySmall' | 'caption' | 'code' | 'eyebrow' | 'label' | 'lead';

export type TextColor = ZoraColorValue;
export type TextEmphasis = ZoraEmphasis;

export type TextWeight = 'bold' | 'medium' | 'regular' | 'semiBold';

export type TextAlign = NonNullable<TextStyle['textAlign']>;

export interface TextProps extends ZoraBaseProps {
  accessibilityHint?: string;
  accessibilityLabel?: string;
  accessibilityLiveRegion?: ReactNativeTextProps['accessibilityLiveRegion'];
  accessibilityRole?: AccessibilityRole;
  align?: Responsive<TextAlign>;
  children?: React.ReactNode;
  color?: Responsive<TextColor>;
  ellipsizeMode?: 'clip' | 'head' | 'middle' | 'tail';
  emphasis?: Responsive<TextEmphasis>;
  i18nKey?: string;
  italic?: boolean;
  nativeID?: string;
  numberOfLines?: number;
  selectable?: boolean;
  /** Internal authoring selection decoration applied to the text host. */
  selectionDecoration?: SurfaceViewProps['selectionDecoration'];
  style?: StyleProp<TextStyle>;
  text?: string;
  variant?: Responsive<TextVariant>;
  weight?: Responsive<TextWeight>;
}
