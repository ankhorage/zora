import type { ChessboardCell, ChessboardProps } from '../../../types/chess';

type ChessboardCellPressHandlerOptions = Pick<
  ChessboardProps,
  'disabled' | 'interactionPolicy' | 'onCellPress' | 'onMoveAttempt' | 'selectedCell'
>;

/*** Creates the caller-owned cell and move intent boundary for an interactive chess presentation. */
export function createChessboardCellPressHandler({
  disabled,
  interactionPolicy,
  onCellPress,
  onMoveAttempt,
  selectedCell,
}: ChessboardCellPressHandlerOptions): (cell: ChessboardCell) => void {
  return (cell) => {
    if (disabled || interactionPolicy === 'passive') return;

    const cellIntent = { column: cell.column, row: cell.row };
    onCellPress?.(cellIntent);
    if (
      selectedCell === null ||
      selectedCell === undefined ||
      cellsEqual(selectedCell, cellIntent)
    ) {
      return;
    }
    onMoveAttempt?.({
      from: { column: selectedCell.column, row: selectedCell.row },
      to: cellIntent,
    });
  };
}

/*** Compares caller-owned coordinates without adding chess-rule semantics. */
function cellsEqual(left: ChessboardCell, right: ChessboardCell): boolean {
  return left.column === right.column && left.row === right.row;
}
