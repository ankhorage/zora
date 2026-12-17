import type React from 'react';

import type { ZoraBaseProps } from './base';

export type ChessboardOrientation = 'black' | 'white';
export type ChessPieceCode = string;

/** A caller-owned cell location in a rectangular chess presentation board. */
export interface ChessboardCell {
  readonly column: number;
  readonly row: number;
}

/** The bounded presentation dimensions supported by Chessboard. */
export interface ChessboardDimensions {
  readonly columns: number;
  readonly rows: number;
}

export interface ChessMoveAttempt {
  readonly from: ChessboardCell;
  readonly to: ChessboardCell;
}

export interface ChessPieceState {
  readonly cell: ChessboardCell;
  readonly color: 'black' | 'white';
  readonly piece: ChessPieceCode;
}

export interface ChessPieceRenderContext {
  readonly cell: ChessboardCell;
  readonly color: string;
  readonly piece: ChessPieceCode;
  /** Available cell edge length in pixels. */
  readonly size: number;
}

export type ChessPieceRenderer = (context: ChessPieceRenderContext) => React.ReactNode;

export interface ChessboardColorScheme {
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

export type ChessboardColorOverrides = Partial<ChessboardColorScheme>;

export interface ChessOpeningBookColorScheme {
  readonly border: string;
  readonly metricSurface: string;
  readonly primaryText: string;
  readonly secondaryText: string;
  readonly selectedSurface: string;
  readonly surface: string;
  readonly surfaceHover: string;
  readonly titleText: string;
}
export type ChessOpeningBookColorOverrides = Partial<ChessOpeningBookColorScheme>;

export interface ChessboardProps extends ZoraBaseProps {
  readonly colorScheme?: ChessboardColorOverrides;
  /** Number of displayed columns, from 2 through 24. */
  readonly columns?: number;
  readonly disabled?: boolean;
  readonly lastMove?: ChessMoveAttempt | null;
  readonly legalTargets?: readonly ChessboardCell[];
  readonly orientation?: ChessboardOrientation;
  readonly pieces?: readonly ChessPieceState[];
  readonly renderPiece?: ChessPieceRenderer;
  /** Enables explicit editor resize controls when a dimensions callback is supplied. */
  readonly resizable?: boolean;
  /** Number of displayed rows, from 2 through 24. */
  readonly rows?: number;
  readonly selectedCell?: ChessboardCell | null;
  readonly showCoordinates?: boolean;
  readonly onCellPress?: (cell: ChessboardCell) => void;
  /** Receives a caller-owned resize proposal; ZORA never mutates board dimensions. */
  readonly onDimensionsChange?: (dimensions: ChessboardDimensions) => void;
  readonly onMoveAttempt?: (move: ChessMoveAttempt) => void;
}

export interface ChessOpeningBookMove {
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

export interface ChessOpeningBookProps extends ZoraBaseProps {
  readonly colorScheme?: ChessOpeningBookColorOverrides;
  readonly emptyText?: string;
  readonly errorText?: string;
  readonly loading?: boolean;
  readonly moves?: readonly ChessOpeningBookMove[];
  readonly selectedMove?: null | string;
  readonly title?: string;
  readonly onMovePress?: (move: ChessOpeningBookMove) => void;
}
