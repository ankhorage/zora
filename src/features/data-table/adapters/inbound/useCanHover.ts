import React from 'react';
import { Platform } from 'react-native';

/*** Reports whether the primary input can hover, so hover-only affordances stay visible on touch. */
export function useCanHover(): boolean {
  return React.useSyncExternalStore(
    subscribeNever,
    () =>
      Platform.OS === 'web' &&
      ((globalThis as MediaQueryHost).matchMedia?.('(hover: hover)').matches ?? false),
    () => false,
  );
}

/*** The input capability is read on render and needs no subscription. */
function subscribeNever(): () => void {
  return () => undefined;
}

interface MediaQueryHost {
  readonly matchMedia?: (query: string) => { readonly matches: boolean };
}
