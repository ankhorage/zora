import type {
  ComponentEventDtoKind,
  ComponentRequirements,
  MediaAssetKind,
  UiComponentBindingMeta,
  UiComponentColorValue,
  UiComponentPropType,
} from '@ankhorage/contracts';

export type ZoraComponentCategory = 'component' | 'foundation' | 'layout' | 'pattern';

/** ZORA authoring additionally describes serializable object-shaped values. */
export type ZoraComponentPropType = 'object' | UiComponentPropType;

export type ZoraComponentPropValue =
  | boolean
  | null
  | number
  | readonly ZoraComponentPropValue[]
  | UiComponentColorValue
  | { readonly [key: string]: ZoraComponentPropValue };

export type ZoraComponentPropAuthoring =
  | { readonly authority: 'instance' }
  | {
      readonly authority: 'theme';
      readonly scope: 'component' | 'global' | 'pattern';
      readonly allowInstanceOverride?: boolean;
    };

export interface ZoraComponentPropArrayItemSchema {
  key: string;
  schema: ZoraComponentPropSchema;
}

export interface ZoraComponentPropSchema {
  category: string;
  type: ZoraComponentPropType;
  authoring?: ZoraComponentPropAuthoring;
  default?: ZoraComponentPropValue;
  enum?: readonly (number | string)[];
  itemSchema?: readonly ZoraComponentPropArrayItemSchema[];
  label?: string;
  mediaKinds?: readonly MediaAssetKind[];
  /**
   * Accepts a per-breakpoint object keyed by the Surface breakpoints (`base`, `sm`, `md`, `lg`, `xl`)
   * whose values follow this schema, in addition to a single unconditional value.
   */
  responsive?: boolean;
}

export interface ZoraComponentBlueprint {
  label: string;
  defaultProps?: Readonly<Record<string, ZoraComponentPropValue>>;
  icon?: { name: string; provider?: string };
}

export interface ZoraComponentI18nMeta {
  fields: readonly { defaultTextProp: string; keyProp: string }[];
}

export type ZoraComponentEventPayloadKind = ComponentEventDtoKind | (string & {});
export type ZoraComponentEventPayloadFieldType =
  'boolean' | 'number' | 'object' | 'record' | 'string' | 'unknown';

export interface ZoraComponentEventPayloadFieldMeta {
  readonly path: string;
  readonly type: ZoraComponentEventPayloadFieldType;
  readonly description?: string;
  readonly label?: string;
}

export interface ZoraComponentEventMeta {
  readonly eventType: ZoraComponentEventPayloadKind;
  readonly label: string;
  readonly description?: string;
  readonly payloadFields?: readonly ZoraComponentEventPayloadFieldMeta[];
}

export interface ZoraComponentSlotMeta {
  allowedChildren?: readonly string[];
  label?: string;
}

export interface ZoraComponentManifestPolicy {
  availability: 'draft-only';
  kind: 'unresolved-element';
  releaseGate: 'blocked';
}

export interface ZoraComponentMeta {
  allowedChildren: readonly string[];
  category: ZoraComponentCategory;
  directManifestNode: boolean;
  name: string;
  props: Readonly<Record<string, ZoraComponentPropSchema>>;
  bindings?: UiComponentBindingMeta;
  blueprint?: ZoraComponentBlueprint;
  description?: string;
  events?: Readonly<Record<string, ZoraComponentEventMeta>>;
  i18n?: ZoraComponentI18nMeta;
  manifestPolicy?: ZoraComponentManifestPolicy;
  note?: string;
  requirements?: ComponentRequirements;
  slots?: Readonly<Record<string, ZoraComponentSlotMeta>>;
}

export type ZoraComponentMetaRegistry = Readonly<Record<string, ZoraComponentMeta>>;
