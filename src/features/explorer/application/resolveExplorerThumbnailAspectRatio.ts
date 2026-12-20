/*** Resolves malformed thumbnail ratios to the established square presentation. */
export function resolveExplorerThumbnailAspectRatio(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 1;
}
