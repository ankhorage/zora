import type React from 'react';

import type {
  GridInteractionRectItem,
  GridMarqueeSelectionMode,
  GridRect,
  GridResizeHandle,
  GridSnapCandidate,
  GridViewport,
} from '@ankhorage/grid-view';

import type { ZoraBaseProps } from './base';

/** A caller-owned world item accepted by the platform interaction adapter. */
export interface GridInteractionItem extends GridInteractionRectItem {
  readonly passive?: boolean;
  readonly readOnly?: boolean;
}

/** Caller-controlled snapping inputs for both world axes. */
export interface GridInteractionSnap {
  readonly priorities: readonly GridSnapCandidate['kind'][];
  readonly tolerancePixels: number;
  readonly enabled?: boolean;
  readonly x?: readonly GridSnapCandidate[];
  readonly y?: readonly GridSnapCandidate[];
}

/** A controlled screen-space drag update from an external caller-owned source. */
export interface GridInteractionExternalDrag {
  readonly phase: 'move' | 'release' | 'start';
  readonly pointer: { readonly x: number; readonly y: number };
  readonly sourceId: string;
}

/** Identifies a caller-owned external source that may release over a grid surface. */
export interface GridInteractionDragSource {
  readonly id: string;
}

/** A world-space drop destination resolved by the receiving grid surface. */
export interface GridInteractionExternalDrop {
  readonly point: { readonly x: number; readonly y: number };
  readonly sourceId: string;
}

/** Events emitted by the adapter; callers remain responsible for mutations. */
export interface GridInteractionIntent {
  readonly itemIds: readonly string[];
  readonly type: 'drop' | 'marquee' | 'move' | 'pan' | 'resize' | 'select';
  readonly drop?: GridInteractionExternalDrop;
  readonly marquee?: GridRect;
  readonly rects?: readonly GridInteractionItem[];
  readonly viewport?: GridViewport;
}

/** Public, controlled inputs for generic world-space grid interaction. */
export interface GridInteractionsProps extends ZoraBaseProps {
  readonly children: React.ReactNode;
  readonly items: readonly GridInteractionItem[];
  readonly viewport: GridViewport;
  readonly dragSource?: GridInteractionDragSource;
  readonly externalDrag?: GridInteractionExternalDrag;
  readonly marqueeMode?: GridMarqueeSelectionMode;
  /** Identifies the resize handle represented by this interaction surface. */
  readonly resizeHandle?: GridResizeHandle;
  readonly selectedIds?: readonly string[];
  readonly snap?: GridInteractionSnap;
  readonly onIntent: (intent: GridInteractionIntent) => void;
  readonly onExternalDrag?: (drag: GridInteractionExternalDrag) => void;
}

/** The non-visual controlled contract consumed by the platform-neutral controller. */
export type GridInteractionsControllerProps = Omit<GridInteractionsProps, 'children'>;

/** Pointer coordinates in viewport pixels, independent of native or web event shapes. */
export interface GridInteractionPointer {
  readonly x: number;
  readonly y: number;
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly shiftKey?: boolean;
  readonly spaceKey?: boolean;
}

/** Imperative handlers supplied to native responders or web pointer adapters. */
export interface GridInteractionsController {
  readonly begin: (pointer: GridInteractionPointer, handle?: GridResizeHandle) => void;
  readonly cancel: () => void;
  readonly drop: (sourceId: string, pointer: GridInteractionPointer) => void;
  readonly end: (pointer: GridInteractionPointer) => void;
  readonly keyDown: (key: string, pointer?: GridInteractionPointer) => boolean;
  readonly move: (pointer: GridInteractionPointer) => void;
  readonly update: (props: GridInteractionsControllerProps) => void;
}

/** Gesture-scoped ownership of ancestor scrolling for one interaction surface. */
export interface GridInteractionScrollLock {
  readonly acquire: () => void;
  readonly release: () => void;
}
