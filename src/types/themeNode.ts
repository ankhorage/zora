import type {
  ColorContrastContext,
  ColorHarmony,
  ColorSelectionTarget,
  ColorSwatchSelectionResult,
  ColorSwatchTiePolicy,
  GeneratedThemeModeColors,
  GeneratedThemeSwatches,
} from '@ankhorage/color-theory';
import type { ThemeConfig } from '@ankhorage/contracts';
import type { SurfaceTheme } from '@ankhorage/surface/theme';

export type ZoraThemeId = string;
export type ZoraThemeMode = 'dark' | 'light';
export interface ZoraTheme {
  harmony: ColorHarmony;
  id: ZoraThemeId;
  name: string;
  primaryColor: string;
}
export type ZoraThemeSwatchRole = keyof GeneratedThemeSwatches;
export interface ZoraThemeSelectionTarget {
  readonly contexts: readonly ColorContrastContext[];
  readonly id: string;
  readonly swatch: ZoraThemeSwatchRole;
  readonly target: ColorSelectionTarget;
  readonly tiePolicy: ColorSwatchTiePolicy;
}
export interface ZoraThemeCompilationOptions {
  readonly selectionTargets?: Partial<Record<ZoraThemeMode, readonly ZoraThemeSelectionTarget[]>>;
}
export interface ZoraThemeSelectionResult {
  readonly request: ZoraThemeSelectionTarget;
  readonly result: ColorSwatchSelectionResult | null;
}
export type ZoraThemeCompilationDiagnosticCode =
  'generated-output-divergence' | 'missing-target-swatch' | 'unresolved-selection-target';
export interface ZoraThemeCompilationDiagnostic {
  readonly code: ZoraThemeCompilationDiagnosticCode;
  readonly message: string;
  readonly mode: ZoraThemeMode;
  readonly path: string;
  readonly severity: 'error';
}
export type ZoraThemeValueOrigin = 'defaulted' | 'derived' | 'direct';
export interface ZoraThemeProvenanceEntry {
  readonly origin: ZoraThemeValueOrigin;
  readonly owner: string;
  readonly path: string;
  readonly inputs?: readonly string[];
}
export interface ZoraComputedThemeMode {
  readonly diagnostics: readonly ZoraThemeCompilationDiagnostic[];
  readonly generated: GeneratedThemeModeColors;
  readonly mode: ZoraThemeMode;
  readonly provenance: readonly ZoraThemeProvenanceEntry[];
  readonly selections: readonly ZoraThemeSelectionResult[];
  readonly surfaceTheme: SurfaceTheme;
}
export interface ZoraComputedTheme {
  readonly dark: ZoraComputedThemeMode;
  readonly diagnostics: readonly ZoraThemeCompilationDiagnostic[];
  readonly light: ZoraComputedThemeMode;
  readonly provenance: readonly ZoraThemeProvenanceEntry[];
  readonly themeConfig: ThemeConfig;
}
