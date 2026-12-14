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

export interface ZoraThemeRecipeBooleanFieldMeta extends ZoraThemeRecipeFieldBase {
  readonly type: 'boolean';
  readonly default?: boolean;
}

export type ZoraThemeRecipeFieldMeta =
  ZoraThemeRecipeBooleanFieldMeta | ZoraThemeRecipeChoiceFieldMeta | ZoraThemeRecipeTokenFieldMeta;

export interface ZoraThemeRecipeMeta {
  readonly fields: Readonly<Record<string, ZoraThemeRecipeFieldMeta>>;
  readonly kind: ZoraThemeRecipeKind;
  readonly name: string;
  readonly description?: string;
}

export type ZoraThemeRecipeMetaRegistry = Readonly<Record<string, ZoraThemeRecipeMeta>>;
