import type React from 'react';

import type { ZoraBaseProps } from './base';

export type ChessBoardOrientation = 'black' | 'white';
export type ChessPieceCode = string;

/** A caller-owned cell location in a rectangular chess presentation board. */
export interface ChessBoardCell {
  readonly column: number;
  readonly row: number;
}

/** The bounded presentation dimensions supported by ChessBoard. */
export interface ChessBoardDimensions {
  readonly columns: number;
  readonly rows: number;
}

export interface ChessMoveAttempt {
  readonly from: ChessBoardCell;
  readonly to: ChessBoardCell;
}

export interface ChessPieceState {
  readonly cell: ChessBoardCell;
  readonly color: 'black' | 'white';
  readonly piece: ChessPieceCode;
}

export interface ChessPieceRenderContext {
  readonly cell: ChessBoardCell;
  readonly color: string;
  readonly piece: ChessPieceCode;
  /** Available cell edge length in pixels. */
  readonly size: number;
}

export type ChessPieceRenderer = (context: ChessPieceRenderContext) => React.ReactNode;

export interface ChessBoardColorScheme {
  readonly border: string;
  readonly coordinateText: string;
  readonly darkPiece: string;
  readonly darkSquare: string;
  readonly darkSquareText: string;
  readonly lastMoveFrom: string;
  readonly lastMoveTo: string;
  readonly legalTarget: string;
  readonly lightPiece: string;
  readonly lightSquare: string;
  readonly lightSquareText: string;
  readonly selectedSquare: string;
}

export type ChessBoardColorOverrides = Partial<ChessBoardColorScheme>;

export interface OpeningBookColorScheme {
  readonly border: string;
  readonly metricSurface: string;
  readonly primaryText: string;
  readonly secondaryText: string;
  readonly selectedSurface: string;
  readonly surface: string;
  readonly surfaceHover: string;
  readonly titleText: string;
}
export type OpeningBookColorOverrides = Partial<OpeningBookColorScheme>;

export interface ChessBoardProps extends ZoraBaseProps {
  readonly colorScheme?: ChessBoardColorOverrides;
  /** Number of displayed columns, from 2 through 24. */
  readonly columns?: number;
  readonly disabled?: boolean;
  readonly lastMove?: ChessMoveAttempt | null;
  readonly legalTargets?: readonly ChessBoardCell[];
  readonly orientation?: ChessBoardOrientation;
  readonly pieces?: readonly ChessPieceState[];
  readonly renderPiece?: ChessPieceRenderer;
  /** Enables explicit editor resize controls when a dimensions callback is supplied. */
  readonly resizable?: boolean;
  /** Number of displayed rows, from 2 through 24. */
  readonly rows?: number;
  readonly selectedCell?: ChessBoardCell | null;
  readonly showCoordinates?: boolean;
  readonly onCellPress?: (cell: ChessBoardCell) => void;
  /** Receives a caller-owned resize proposal; ZORA never mutates board dimensions. */
  readonly onDimensionsChange?: (dimensions: ChessBoardDimensions) => void;
  readonly onMoveAttempt?: (move: ChessMoveAttempt) => void;
}

export interface OpeningBookMove {
  readonly san: string;
  readonly blackWinRate?: number;
  readonly drawRate?: number;
  readonly eco?: string;
  readonly fen?: string;
  readonly games?: number;
  readonly name?: string;
  readonly uci?: string;
  readonly whiteWinRate?: number;
}

export interface OpeningBookProps extends ZoraBaseProps {
  readonly colorScheme?: OpeningBookColorOverrides;
  readonly emptyText?: string;
  readonly errorText?: string;
  readonly loading?: boolean;
  readonly moves?: readonly OpeningBookMove[];
  readonly selectedMove?: null | string;
  readonly title?: string;
  readonly onMovePress?: (move: OpeningBookMove) => void;
}
