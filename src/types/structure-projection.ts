import type {
  BindingCondition,
  BindingExpression,
  BindingInputMap,
  ComponentDataBindingRegistry,
  EventBinding,
  PropBinding,
  UiNode,
} from '@ankhorage/contracts';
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
export type StructureEditorHint = 'color' | 'date' | 'multiline' | 'password' | 'radio' | 'select';

/** Semantic hints recognized by the vocabulary that no ZORA manifest control can bind yet. */
export type StructureUnmappedSemanticHint = 'media' | 'url';

/** Explicit serializable arrangement for one projected position. */
export type StructurePresentationVariant =
  'collection' | 'compact' | 'property-source' | 'property-value' | 'section';

/** One owner-declared choice for a string position. */
export interface StructurePresentationOption {
  readonly label: string;
  readonly value: string;
}

/** One owner-declared form a union without a discriminator can be switched to. */
export interface StructurePresentationChoice {
  /**
   * Owner-valid value written when the choice is selected. The union variants it satisfies are the
   * ones the choice stands for.
   */
  readonly initialValue: StructureValue;
  readonly label: string;
  /**
   * Presentation of the value while this choice is active. Choices that stand for the same variants
   * are told apart by `options`: a choice listing the current value wins over one without options.
   */
  readonly presentation?: Pick<
    StructurePresentationHint,
    'commit' | 'editor' | 'options' | 'placeholder'
  >;
}

/** Explicit owner-supplied presentation for one structure position; never inferred from names. */
export interface StructurePresentationHint {
  /**
   * Forms offered for a union without a discriminator in edit mode. Selecting one replaces the whole
   * union value with its `initialValue`; other positions ignore them.
   */
  readonly choices?: readonly StructurePresentationChoice[];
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
  /** Owner-declared choices for a string position in its current context. */
  readonly options?: readonly StructurePresentationOption[];
  readonly placeholder?: string;
  readonly readOnly?: boolean;
  /**
   * An owner-selected arrangement using existing canonical ZORA nodes. It changes presentation only;
   * descriptor semantics, bindings, mutation authority and read-only handling remain unchanged.
   */
  readonly variant?: StructurePresentationVariant;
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

/** One bound control for a scalar position and how its event maps to the owner value. */
export interface StructureScalarControl {
  readonly eventName: string;
  readonly node: UiNode;
  readonly type: string;
  /** The entered value as the control event carries it. */
  readonly typed: BindingExpression;
  readonly valueProp: string;
  /** Control-only view state, bound and stored beside the owner value. */
  readonly view?: {
    readonly events: readonly EventBinding[];
    readonly props: ValueMap<string, PropBinding>;
  };
  /** Guards an immediate owner write against events that do not change the value. */
  readonly when?: BindingCondition;
  /** Turns entered text into the owner value; only TextInput converts. */
  readonly parse: (text: BindingExpression) => BindingExpression;
  readonly read: (value: BindingExpression) => BindingExpression;
}
