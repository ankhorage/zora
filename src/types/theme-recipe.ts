import type { ZoraColor } from './theme';

export type ZoraThemeTokenFamily = 'colors' | 'radii' | 'shadows' | 'spacing' | 'typography';

export type ZoraThemeRecipeKind = 'component' | 'pattern';

interface ZoraThemeRecipeFieldBase {
  readonly label: string;
  readonly description?: string;
}

export interface ZoraThemeRecipeTokenFieldMeta extends ZoraThemeRecipeFieldBase {
  readonly tokenFamily: ZoraThemeTokenFamily;
  readonly type: 'token';
  readonly default?: string;
}

export interface ZoraThemeRecipeChoiceFieldMeta extends ZoraThemeRecipeFieldBase {
  readonly options: readonly string[];
  readonly type: 'choice';
  readonly default?: string;
}

/*** A role choice that also accepts a persisted swatch reference with per-paint alpha. */
export interface ZoraThemeRecipeColorFieldMeta extends ZoraThemeRecipeFieldBase {
  readonly options: readonly ZoraColor[];
  readonly type: 'color';
  readonly default?: ZoraColor;
}

export interface ZoraThemeRecipeBooleanFieldMeta extends ZoraThemeRecipeFieldBase {
  readonly type: 'boolean';
  readonly default?: boolean;
}

export type ZoraThemeRecipeFieldMeta =
  | ZoraThemeRecipeBooleanFieldMeta
  | ZoraThemeRecipeChoiceFieldMeta
  | ZoraThemeRecipeColorFieldMeta
  | ZoraThemeRecipeTokenFieldMeta;

export interface ZoraThemeRecipeMeta {
  readonly fields: Readonly<Record<string, ZoraThemeRecipeFieldMeta>>;
  readonly kind: ZoraThemeRecipeKind;
  readonly name: string;
  readonly description?: string;
}

export type ZoraThemeRecipeMetaRegistry = Readonly<Record<string, ZoraThemeRecipeMeta>>;
