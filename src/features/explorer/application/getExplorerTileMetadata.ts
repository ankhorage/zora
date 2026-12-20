import { formatBytes } from '@ankhorage/utility/number';

import type { ExplorerItem } from '../../../types/explorer';

/*** Formats available portable media facts without synthesizing provider data. */
export function getExplorerTileMetadata(item: ExplorerItem): readonly string[] {
  return [
    getExplorerDimensions(item),
    getExplorerSize(item.sizeBytes),
    item.contentType ?? item.kind,
    item.kind === 'video' ? getExplorerDuration(item.durationSeconds) : undefined,
  ].filter((value): value is string => value !== undefined);
}

/*** Formats supplied media dimensions only when both axes are usable. */
function getExplorerDimensions(item: ExplorerItem): string | undefined {
  if (!isPositiveFiniteNumber(item.width) || !isPositiveFiniteNumber(item.height)) return undefined;
  return `${item.width} × ${item.height}`;
}

/*** Formats a supplied non-negative byte size through the canonical Utility API. */
function getExplorerSize(sizeBytes: number | undefined): string | undefined {
  return isNonNegativeFiniteNumber(sizeBytes) ? formatBytes(sizeBytes) : undefined;
}

/*** Formats a supplied video duration as whole minutes and seconds. */
function getExplorerDuration(durationSeconds: number | undefined): string | undefined {
  if (!isNonNegativeFiniteNumber(durationSeconds)) return undefined;
  const seconds = Math.floor(durationSeconds);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/*** Identifies a finite positive measurement. */
function isPositiveFiniteNumber(value: number | undefined): value is number {
  return value !== undefined && Number.isFinite(value) && value > 0;
}

/*** Identifies a finite value that may legitimately be zero. */
function isNonNegativeFiniteNumber(value: number | undefined): value is number {
  return value !== undefined && Number.isFinite(value) && value >= 0;
}
