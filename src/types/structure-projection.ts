import type { BindingInputMap, ComponentDataBindingRegistry, UiNode } from '@ankhorage/contracts';
import type { Capability } from '@ankhorage/contracts/capability';
import type {
  StructureDescriptor,
  StructureDiagnosticCode,
  StructureReferenceResolver,
  StructureValue,
  ValueMap,
} from '@ankhorage/structure';

export type StructureProjectionMode = 'edit' | 'read';

/** Editor hints that map to an existing ZORA control for a compatible structure. */
export type StructureEditorHint = 'date' | 'multiline' | 'password' | 'radio' | 'select';

/** Semantic hints recognized by the vocabulary that no ZORA manifest control can bind yet. */
export type StructureUnmappedSemanticHint = 'color' | 'media' | 'url';

/** One owner-declared choice: a string, or a complete replacement value of an open union. */
export interface StructurePresentationOption {
  readonly label: string;
  readonly value: StructureValue;
}

/** Explicit owner-supplied presentation for one structure position; never inferred from names. */
export interface StructurePresentationHint {
  /**
   * `explicit` keeps typed text in a Runtime draft and writes it only on Apply, for owner values
   * whose partially typed forms are invalid.
   */
  readonly commit?: 'explicit';
  readonly description?: string;
  readonly editor?: StructureEditorHint | StructureUnmappedSemanticHint;
  readonly helperText?: string;
  /** Text shown for an absent optional value that is inherited or defaulted by its owner. */
  readonly inherited?: string;
  /**
   * Owner-valid value written when this position is added as an optional field, list item or keyed
   * entry, replacing the structural initial value. It must satisfy the descriptor.
   */
  readonly initialValue?: StructureValue;
  readonly label?: string;
  /**
   * Owner-declared choices for a string position or a union without a discriminator, in its current
   * context. A union choice is a complete value that replaces the whole union value.
   */
  readonly options?: readonly StructurePresentationOption[];
  readonly placeholder?: string;
  readonly readOnly?: boolean;
}

/**
 * Hints keyed by `/`-joined, URI-encoded value path (`''` is the root). A key may use `*` in place
 * of any list index, map key, registry key or set member.
 */
export type StructurePresentation = ValueMap<string, StructurePresentationHint>;

/** Generated control texts; defaults are English. */
export interface StructureProjectionLabels {
  readonly add: string;
  readonly apply: string;
  readonly empty: string;
  readonly moveDown: string;
  readonly moveUp: string;
  readonly newKey: string;
  readonly notSet: string;
  readonly remove: string;
  readonly rename: string;
}

export type StructureProjectionDiagnosticCode =
  | 'incompatible-presentation'
  | 'missing-mutation-capability'
  | 'unsupported-editing'
  | 'unsupported-editor'
  | StructureDiagnosticCode;

export interface StructureProjectionDiagnostic {
  readonly code: StructureProjectionDiagnosticCode;
  readonly message: string;
  readonly path: readonly string[];
  readonly severity: 'error' | 'warning';
}

export interface StructureProjectionInput {
  /** Stable id of the root node; every descendant id derives from it and the value path. */
  readonly idPrefix: string;
  readonly mode: StructureProjectionMode;
  readonly structure: StructureDescriptor;
  /** Current owner value; collections, optional fields and union variants project from it. */
  readonly value: StructureValue;
  readonly labels?: Partial<StructureProjectionLabels>;
  /** Owner capability that authorizes and applies Structure mutations; required for edit. */
  readonly mutationCapability?: Capability['id'];
  /**
   * Serializable owner input expressions included with every editable mutation request. Canonical
   * Structure mutation fields take precedence when a context key has the same name.
   */
  readonly mutationContext?: BindingInputMap;
  readonly presentation?: StructurePresentation;
  readonly resolveReference?: StructureReferenceResolver;
  /** Runtime state path under which the owner exposes the value. */
  readonly statePath?: readonly string[];
}

export type StructureProjectionResult =
  | {
      readonly bindings: ComponentDataBindingRegistry;
      readonly diagnostics: readonly StructureProjectionDiagnostic[];
      readonly node: UiNode;
      readonly ok: true;
    }
  | {
      readonly diagnostics: readonly StructureProjectionDiagnostic[];
      readonly ok: false;
    };

export interface StructureProjectionContext {
  readonly idPrefix: string;
  readonly labels: StructureProjectionLabels;
  readonly mode: StructureProjectionMode;
  readonly mutationCapability: Capability['id'] | undefined;
  readonly mutationContext: BindingInputMap | undefined;
  readonly presentation: StructurePresentation;
  readonly resolveReference: StructureReferenceResolver | undefined;
  readonly statePath: readonly string[];
}

/** Where a value sits: concrete value path, wildcard pattern path and the label it shows. */
export interface StructureProjectionPosition {
  /** Container positions show a titled frame; entries inside a frame are bare. */
  readonly framed: boolean;
  readonly label: string;
  readonly path: readonly string[];
  readonly pattern: readonly string[];
  /** Object fields that are shown by their container instead, such as a registry identity. */
  readonly omit?: readonly string[];
}

export interface StructureProjectionFragment {
  readonly bindings: ComponentDataBindingRegistry;
  readonly diagnostics: readonly StructureProjectionDiagnostic[];
  readonly node: UiNode;
}

/** Recursion hook so container projectors stay free of import cycles. */
export type StructureProjectChild = (
  context: StructureProjectionContext,
  structure: StructureDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
) => StructureProjectionFragment;

/** Merged sibling fragments: ordered nodes with their shared bindings and diagnostics. */
export interface StructureProjectionCollected {
  readonly bindings: ComponentDataBindingRegistry;
  readonly diagnostics: readonly StructureProjectionDiagnostic[];
  readonly nodes: readonly UiNode[];
}
