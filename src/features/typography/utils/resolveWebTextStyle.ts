import type React from 'react';
import { type StyleProp, StyleSheet, type TextStyle } from 'react-native';

/*** Converts the portable text-style fields supported by semantic HTML text elements. */
export function resolveWebTextStyle(style: StyleProp<TextStyle>): React.CSSProperties {
  const flattened = StyleSheet.flatten(style);
  if (flattened == null) return {};
  return {
    ...(typeof flattened.color === 'string' ? { color: flattened.color } : {}),
    ...(typeof flattened.fontFamily === 'string' ? { fontFamily: flattened.fontFamily } : {}),
    ...(typeof flattened.fontSize === 'number' || typeof flattened.fontSize === 'string'
      ? { fontSize: flattened.fontSize }
      : {}),
    ...(typeof flattened.fontStyle === 'string' ? { fontStyle: flattened.fontStyle } : {}),
    ...(typeof flattened.fontWeight === 'number' || typeof flattened.fontWeight === 'string'
      ? { fontWeight: flattened.fontWeight }
      : {}),
    ...(typeof flattened.letterSpacing === 'number'
      ? { letterSpacing: flattened.letterSpacing }
      : {}),
    ...(typeof flattened.lineHeight === 'number'
      ? { lineHeight: `${flattened.lineHeight}px` }
      : {}),
    ...(isWebTextAlign(flattened.textAlign) ? { textAlign: flattened.textAlign } : {}),
    ...(typeof flattened.textDecorationLine === 'string'
      ? { textDecorationLine: flattened.textDecorationLine }
      : {}),
  };
}

/*** Narrows React Native's text alignment vocabulary to browser-supported values. */
function isWebTextAlign(
  value: TextStyle['textAlign'],
): value is Exclude<NonNullable<TextStyle['textAlign']>, 'auto'> {
  return ['center', 'end', 'justify', 'left', 'right', 'start'].includes(value ?? '');
}
