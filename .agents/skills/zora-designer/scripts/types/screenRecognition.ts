/*** Axis-aligned pixel rectangle produced by Image recognition primitives. */
export interface ScreenRect {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

export type ScreenArrangement = 'grid' | 'horizontal' | 'none' | 'vertical';

/*** One region of the Image visual graph, optionally carrying OCR text evidence. */
export interface ScreenVisualNode {
  readonly arrangement: ScreenArrangement;
  readonly bounds: ScreenRect;
  readonly children: readonly ScreenVisualNode[];
  readonly id: string;
  readonly repeated: boolean;
  readonly text?: string;
}

export interface ScreenVisualGraph {
  readonly height: number;
  readonly root: ScreenVisualNode;
  readonly width: number;
}

export interface ScreenTextObservation {
  readonly text: string;
  readonly bounds?: ScreenRect;
  /** Normalized zero-to-one confidence when the OCR provider exposes it. */
  readonly confidence?: number;
}

export interface ScreenOcrWord {
  readonly bounds: ScreenRect;
  /** Tesseract percentage confidence. */
  readonly confidence: number;
  readonly text: string;
}

export interface ScreenOcrLine extends ScreenOcrWord {
  readonly words: readonly ScreenOcrWord[];
}

export interface ScreenOcrResult {
  /** Tesseract percentage confidence. */
  readonly confidence: number;
  readonly lines: readonly ScreenOcrLine[];
  readonly text: string;
}

export interface ScreenRegionOcr {
  readonly recognizeAsync: (image: Uint8Array) => Promise<readonly ScreenTextObservation[]>;
}

/*** Local Tesseract settings; trained data is always loaded offline from the required `langPath`. */
export interface ScreenOcrOptions {
  readonly langPath: string;
  readonly lang?: string;
}

export interface ScreenOcr extends ScreenRegionOcr {
  readonly recognizeScreenAsync: () => Promise<readonly ScreenTextObservation[]>;
}

export interface ScreenDiagnostic {
  readonly kind: 'ocr' | 'structure' | 'unresolved';
  readonly message: string;
  readonly nodeId?: string;
}

export interface ScreenCandidateEvidence {
  readonly componentName: string;
  readonly nodeId: string;
  readonly score: number;
}

/*** Published `@ankhorage/image` recognition primitives consumed by the skill. */
export interface ImageRecognitionApi {
  readonly attachOcrObservations: (
    graph: ScreenVisualGraph,
    observations: readonly ScreenTextObservation[],
  ) => ScreenVisualGraph;
  readonly createVisualGraph: (
    regions: readonly { readonly bounds: ScreenRect }[],
    width: number,
    height: number,
  ) => ScreenVisualGraph;
  readonly detectContourRegionsAsync: (pixels: {
    readonly data: Uint8Array;
    readonly height: number;
    readonly width: number;
  }) => Promise<readonly { readonly bounds: ScreenRect }[]>;
  readonly normalizeImageRgbaAsync: (input: string | Uint8Array) => Promise<{
    readonly data: Uint8Array;
    readonly encoded: Uint8Array;
    readonly height: number;
    readonly width: number;
  }>;
  readonly recognizeTextAsync: (input: {
    readonly input: Uint8Array;
    readonly langPath: string;
    readonly lang?: string;
    readonly mode?: 'auto' | 'single-line';
  }) => Promise<ScreenOcrResult>;
  readonly recoverRegionOcrObservationsAsync: (input: {
    readonly graph: ScreenVisualGraph;
    readonly image: Uint8Array;
    readonly ocr: ScreenRegionOcr;
  }) => Promise<{
    readonly diagnostics: readonly { readonly message: string; readonly nodeId: string }[];
    readonly observations: readonly ScreenTextObservation[];
  }>;
}

/*** Schema of one owner-declared component prop, restricted to the fields recognition reads. */
export interface ScreenPropSchema {
  readonly type: string;
  readonly category?: string;
  readonly default?: unknown;
  readonly enum?: readonly unknown[];
  readonly itemSchema?: readonly { readonly key: string; readonly schema: ScreenPropSchema }[];
}

/*** Owner-declared ZORA component metadata, restricted to the fields recognition reads. */
export interface ScreenComponentMeta {
  readonly allowedChildren: readonly string[];
  readonly category: string;
  readonly directManifestNode: boolean;
  readonly name: string;
  readonly props: Readonly<Record<string, ScreenPropSchema>>;
  readonly bindings?: { readonly events?: Readonly<Record<string, unknown>> };
  readonly blueprint?: { readonly defaultProps?: Readonly<Record<string, unknown>> };
  readonly description?: string;
  readonly events?: Readonly<Record<string, unknown>>;
  readonly i18n?: { readonly fields: readonly { readonly defaultTextProp: string }[] };
  readonly manifestPolicy?: { readonly kind?: string };
  readonly slots?: { readonly children?: { readonly allowedChildren?: readonly string[] } };
}

export interface ScreenSpecNode {
  readonly id: string;
  readonly type: string;
  readonly children?: readonly ScreenSpecNode[];
  readonly props?: Readonly<Record<string, unknown>>;
}

export interface ScreenAnalysisOptions {
  readonly components: readonly ScreenComponentMeta[];
  readonly screen: {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly title?: string;
  };
  readonly minConfidence?: number;
  readonly ocr?: ScreenOcrOptions;
  readonly unresolvedComponentName?: string;
}

export interface ScreenAnalysisResult {
  readonly candidates: readonly ScreenCandidateEvidence[];
  readonly confidence: number;
  readonly diagnostics: readonly ScreenDiagnostic[];
  readonly graph: ScreenVisualGraph;
  readonly screen: {
    readonly id: string;
    readonly name: string;
    readonly root: ScreenSpecNode;
    readonly description?: string;
    readonly title?: string;
  };
}

export interface ScoredScreenComponent {
  readonly component: ScreenComponentMeta;
  readonly score: number;
}

/*** Mutable evidence collectors and owner metadata shared by candidate scoring. */
export interface ScreenScoringContext {
  readonly candidates: ScreenCandidateEvidence[];
  readonly components: readonly ScreenComponentMeta[];
  readonly minConfidence: number;
  readonly unresolvedComponentName?: string;
}

export interface ScreenMatchContext extends ScreenScoringContext {
  readonly diagnostics: ScreenDiagnostic[];
}

/*** One visual region matched to an owner component, before conversion to a ScreenSpec node. */
export interface MatchedScreenNode {
  readonly children: readonly MatchedScreenNode[];
  readonly component: ScreenComponentMeta;
  readonly score: number;
  readonly visual: ScreenVisualNode;
  readonly props?: Readonly<Record<string, unknown>>;
}

export interface ScreenMatchResult {
  readonly candidates: readonly ScreenCandidateEvidence[];
  readonly confidence: number;
  readonly diagnostics: readonly ScreenDiagnostic[];
  readonly root: ScreenSpecNode;
}
