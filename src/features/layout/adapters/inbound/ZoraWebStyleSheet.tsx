import React from 'react';
import { Platform, StyleSheet } from 'react-native';

type ReactNativeWebStyleSheet = Readonly<{
  id: string;
  textContent: string;
}>;

/*** Hoists the React Native Web styles required by a server-rendered ZORA application. */
export function ZoraWebStyleSheet() {
  const sheet = getReactNativeWebStyleSheet();
  if (sheet === null) return null;

  return (
    <style id={sheet.id} precedence="react-native-web">
      {sheet.textContent}
    </style>
  );
}

/*** Reads React Native Web's public stylesheet without changing native rendering. */
function getReactNativeWebStyleSheet(): ReactNativeWebStyleSheet | null {
  if (Platform.OS !== 'web' || !('getSheet' in StyleSheet)) return null;

  return (StyleSheet.getSheet as () => ReactNativeWebStyleSheet)();
}
