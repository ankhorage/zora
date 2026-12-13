import type React from 'react';

import type {
  ZoraComponentMeta,
  ZoraComponentPropSchema,
  ZoraComponentPropValue,
} from './authoring';
import type { ZoraThemeRecipeFieldMeta, ZoraThemeRecipeMetaRegistry } from './theme-recipe';

export interface AuthoringSelectionItemState<TItem> {
  readonly disabled: boolean;
  readonly item: TItem;
  readonly selected: boolean;
  readonly select: () => void;
}

export interface AuthoringSelectionAdapterProps<TItem> {
  readonly items: readonly TItem[];
  readonly disabled?: boolean;
  readonly selectedItemId?: string;
  readonly getItemId: (item: TItem) => string;
  readonly renderItem: (state: AuthoringSelectionItemState<TItem>) => React.ReactNode;
  readonly onSelectionChange?: (item: null | TItem) => void;
}

export interface AuthoringPropertyControlState<TNode> {
  readonly component: ZoraComponentMeta;
  readonly disabled: boolean;
  readonly name: string;
  readonly node: TNode;
  readonly required: boolean;
  readonly schema: ZoraComponentPropSchema;
  readonly value: undefined | ZoraComponentPropValue;
  readonly onChange: (value: undefined | ZoraComponentPropValue) => void;
}

export interface AuthoringPropertyInspectorAdapterProps<TNode> {
  readonly component: null | ZoraComponentMeta;
  readonly node: null | TNode;
  readonly disabled?: boolean;
  readonly getPropertyValue: (node: TNode, name: string) => undefined | ZoraComponentPropValue;
  readonly renderProperty: (state: AuthoringPropertyControlState<TNode>) => React.ReactNode;
  readonly isPropertyDisabled?: (
    node: TNode,
    name: string,
    schema: ZoraComponentPropSchema,
  ) => boolean;
  readonly isPropertyRequired?: (
    node: TNode,
    name: string,
    schema: ZoraComponentPropSchema,
  ) => boolean;
  readonly onPropertyChange?: (
    node: TNode,
    name: string,
    value: undefined | ZoraComponentPropValue,
  ) => void;
}

export interface AuthoringBindingControlState<TNode, TBinding> {
  readonly binding: TBinding | undefined;
  readonly component: ZoraComponentMeta;
  readonly disabled: boolean;
  readonly label: string;
  readonly name: string;
  readonly node: TNode;
  readonly required: boolean;
  readonly description?: string;
  readonly onChange: (binding: TBinding | undefined) => void;
}

export interface AuthoringBindingEditorAdapterProps<TNode, TBinding> {
  readonly component: null | ZoraComponentMeta;
  readonly node: null | TNode;
  readonly disabled?: boolean;
  readonly getBinding: (node: TNode, name: string) => TBinding | undefined;
  readonly renderBinding: (state: AuthoringBindingControlState<TNode, TBinding>) => React.ReactNode;
  readonly isBindingDisabled?: (node: TNode, name: string) => boolean;
  readonly isBindingRequired?: (node: TNode, name: string) => boolean;
  readonly onBindingChange?: (node: TNode, name: string, binding: TBinding | undefined) => void;
}

export interface ThemeRecipeFieldControlState<TTheme> {
  readonly disabled: boolean;
  readonly field: ZoraThemeRecipeFieldMeta;
  readonly fieldName: string;
  readonly recipeName: string;
  readonly required: boolean;
  readonly theme: TTheme;
  readonly value: boolean | string | undefined;
  readonly onChange: (value: boolean | string | undefined) => void;
}

export interface ThemeEditorAdapterProps<TTheme> {
  readonly theme: null | TTheme;
  readonly disabled?: boolean;
  readonly recipes?: ZoraThemeRecipeMetaRegistry;
  readonly getRecipeFieldValue: (
    theme: TTheme,
    recipeName: string,
    fieldName: string,
  ) => boolean | string | undefined;
  readonly renderField: (state: ThemeRecipeFieldControlState<TTheme>) => React.ReactNode;
  readonly isFieldDisabled?: (theme: TTheme, recipeName: string, fieldName: string) => boolean;
  readonly isFieldRequired?: (theme: TTheme, recipeName: string, fieldName: string) => boolean;
  readonly onRecipeFieldChange?: (
    theme: TTheme,
    recipeName: string,
    fieldName: string,
    value: boolean | string | undefined,
  ) => void;
}
