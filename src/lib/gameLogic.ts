import type { Board, Player, CellValue } from '@/types';

const WINNING_COMBINATIONS: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board: Board): { winner: Player | null; winningCells: number[] } {
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, winningCells: combo };
    }
  }
  return { winner: null, winningCells: [] };
}

export function checkDraw(board: Board): boolean {
  return board.every((cell: CellValue) => cell !== null);
}

export function createEmptyBoard(): Board {
  return Array(9).fill(null);
}
