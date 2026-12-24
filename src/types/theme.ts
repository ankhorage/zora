import type {
  SurfaceColor,
  SurfaceColorValue,
  SurfaceEmphasis,
  SurfacePaletteColor,
  SurfaceStatusColor,
} from '@ankhorage/surface';

import type {
  ZoraComputedTheme,
  ZoraComputedThemeMode,
  ZoraTheme,
  ZoraThemeCompilationDiagnostic,
  ZoraThemeCompilationDiagnosticCode,
  ZoraThemeCompilationOptions,
  ZoraThemeId,
  ZoraThemeMode,
  ZoraThemeProvenanceEntry,
  ZoraThemeSelectionResult,
  ZoraThemeSelectionTarget,
  ZoraThemeSwatchRole,
  ZoraThemeValueOrigin,
} from './themeNode';

export type {
  ZoraComputedTheme,
  ZoraComputedThemeMode,
  ZoraTheme,
  ZoraThemeCompilationDiagnostic,
  ZoraThemeCompilationDiagnosticCode,
  ZoraThemeCompilationOptions,
  ZoraThemeId,
  ZoraThemeMode,
  ZoraThemeProvenanceEntry,
  ZoraThemeSelectionResult,
  ZoraThemeSelectionTarget,
  ZoraThemeSwatchRole,
  ZoraThemeValueOrigin,
};

export type ZoraPaletteColor = SurfacePaletteColor;
export type ZoraStatusColor = SurfaceStatusColor;
export type ZoraColor = SurfaceColor;
/** A semantic role name, or one exact palette or custom swatch paint with optional alpha. */
export type ZoraColorValue = SurfaceColorValue;
export type ZoraEmphasis = SurfaceEmphasis;
