import type { StyleProp, ViewStyle } from 'react-native';

/*** Merges an individual Card background into the style forwarded to the Surface Card; the published Surface Card contract exposes background colour only through `style`. */
export function resolveCardStyle(
  style: StyleProp<ViewStyle>,
  bg: string | undefined,
): StyleProp<ViewStyle> {
  return bg === undefined ? style : [style, { backgroundColor: bg }];
}
