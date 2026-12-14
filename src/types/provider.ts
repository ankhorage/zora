import type React from 'react';

import type { ThemeConfig } from '@ankhorage/contracts';
import type { ToastProviderProps as SurfaceToastProviderProps } from '@ankhorage/surface';

import type { ZoraTheme, ZoraThemeMode } from './theme';

export type ZoraToastCapability = boolean | Omit<SurfaceToastProviderProps, 'children'>;

export interface ZoraProviderProps {
  children: React.ReactNode;
  bottomSheet?: boolean;
  initialMode?: ZoraThemeMode;
  mode?: ZoraThemeMode;
  theme?: ZoraTheme;
  themeConfig?: ThemeConfig;
  toast?: ZoraToastCapability;
}

export interface ZoraRuntimeCapabilitiesProps {
  children: React.ReactNode;
  bottomSheet?: boolean;
  toast?: ZoraToastCapability;
}
