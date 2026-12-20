import type { ZoraBaseProps } from './base';

/** Portable catalogue row. Providers retain permissions, pagination and storage objects. */
export type ExplorerItemKind = 'audio' | 'document' | 'file' | 'folder' | 'image' | 'video';

export interface ExplorerItem {
  readonly id: string;
  readonly kind: ExplorerItemKind;
  readonly name: string;
  readonly contentType?: string;
  readonly disabled?: boolean;
  readonly durationSeconds?: number;
  /** Original media height when the provider has supplied it. */
  readonly height?: number;
  readonly providerId?: string;
  readonly sizeBytes?: number;
  readonly thumbnailUri?: string;
  readonly uri?: string;
  /** Original media width when the provider has supplied it. */
  readonly width?: number;
}

export type ExplorerSelectionMode = 'multi' | 'single';

/** Provider-owned access state projected into the portable explorer presentation. */
export type ExplorerPermissionStatus = 'denied' | 'granted' | 'limited' | 'unavailable';

export interface ExplorerActivateEvent {
  readonly id: string;
}

export interface ExplorerSelectionChangeEvent {
  readonly selectedIds: readonly string[];
}

/** Requests the next provider page without exposing a provider cursor or native object. */
export interface ExplorerPageRequestEvent {
  readonly loadedItemCount: number;
}

export interface ExplorerProps extends ZoraBaseProps {
  items: readonly ExplorerItem[];
  defaultSelectedIds?: readonly string[];
  disabled?: boolean;
  emptyText?: string;
  errorText?: string;
  /** Provider paging remains application-owned; Explorer only requests the next page near its end. */
  hasMore?: boolean;
  height?: number;
  loading?: boolean;
  loadingMore?: boolean;
  /**
   * Stable serializable identity for a provider collection.
   *
   * Supply this whenever paging is enabled so a replacement collection with the same number of
   * loaded rows receives its own initial page request.
   */
  pagingCollectionId?: string;
  /**
   * Provider-controlled retry token for the current page boundary.
   *
   * Change this after a failed request to permit one deliberate retry without causing automatic
   * retry loops.
   */
  pagingRetryToken?: string;
  /** Never pass a native permission object through this presentation boundary. */
  permissionStatus?: ExplorerPermissionStatus;
  permissionText?: string;
  readOnly?: boolean;
  selectedIds?: readonly string[];
  selectionMode?: ExplorerSelectionMode;
  /** Reveals available file metadata below each tile name. */
  showMetadata?: boolean;
  /** Width divided by height for tile thumbnails; defaults to the established square presentation. */
  thumbnailAspectRatio?: number;
  tileSize?: number;
  width?: number;
  zoom?: number;
  onActivate?: (event: ExplorerActivateEvent) => void;
  onLoadMore?: (event: ExplorerPageRequestEvent) => void;
  onRequestPermission?: () => void;
  onSelectionChange?: (event: ExplorerSelectionChangeEvent) => void;
}
