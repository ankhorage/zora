/*** A measured dimension must equal `equals` or reach at least `min`, in logical units. */
export interface ZoraDimensionExpectation {
  readonly equals?: number;
  readonly min?: number;
}

export type ZoraDimensions = Readonly<Record<string, ZoraDimensionExpectation>>;

/*** Resolved geometry of one semantic component role. */
export interface ZoraComponentGeometry {
  readonly defaultSize?: string;
  readonly densities?: Readonly<
    Record<string, { readonly dimensions?: ZoraDimensions; readonly size?: string }>
  >;
  readonly dimensions?: ZoraDimensions;
  readonly sizes?: Readonly<Record<string, ZoraDimensions>>;
}

/***
 * Serializable geometry policy resolved from one theme. Measurement tolerance belongs to the
 * evaluator that compares against it and is therefore not part of the policy.
 */
export interface ZoraGeometryPolicy {
  readonly components: Readonly<Record<string, ZoraComponentGeometry>>;
  readonly gutters: readonly { readonly inline: number; readonly minWidth: number }[];
  readonly spacing: Readonly<Record<string, number>>;
  readonly targets: {
    readonly comfort: number;
    readonly fineComfort: number;
    readonly floor: number;
  };
  readonly version: 1;
}
