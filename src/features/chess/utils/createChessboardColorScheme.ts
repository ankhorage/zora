import type { ChessboardColorOverrides, ChessboardColorScheme } from '../../../types/chess';

export interface ChessColorThemeShape {
  semantics: {
    action: {
      primary: {
        softBg: string;
      };
    };
    content: {
      default: string;
      muted: string;
    };
    neutral: {
      divider: string;
      surface: string;
      surfaceHover: string;
    };
    success: {
      softBg: string;
    };
    warning: {
      softBg: string;
    };
  };
}

/***
 * Creates the theme-derived palette used by `Chessboard`.
 *
 * Use `createChessboardColorScheme` when custom board overlays, piece renderers,
 * or adjacent chess UI need to share the same square, highlight, coordinate, and
 * piece colors as the built-in board.
 *
 */
export function createChessboardColorScheme(
  theme: ChessColorThemeShape,
  overrides?: ChessboardColorOverrides,
): ChessboardColorScheme {
  return {
    border: theme.semantics.neutral.divider,
    coordinateText: theme.semantics.content.muted,
    darkPiece: theme.semantics.content.default,
    darkSquare: theme.semantics.neutral.surfaceHover,
    darkSquareText: theme.semantics.content.muted,
    lastMoveFrom: theme.semantics.warning.softBg,
    lastMoveTo: theme.semantics.warning.softBg,
    legalTarget: theme.semantics.success.softBg,
    lightPiece: theme.semantics.content.default,
    lightSquare: theme.semantics.neutral.surface,
    lightSquareText: theme.semantics.content.muted,
    selectedSquare: theme.semantics.action.primary.softBg,
    ...overrides,
  };
}
