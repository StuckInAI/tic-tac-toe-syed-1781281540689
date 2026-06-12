import clsx from 'clsx';
import type { Board as BoardType } from '@/types';
import Cell from '@/components/Cell';

type BoardProps = {
  board: BoardType;
  winningCells: number[];
  onCellClick: (index: number) => void;
  gameOver: boolean;
};

export default function Board({ board, winningCells, onCellClick, gameOver }: BoardProps) {
  return (
    <div
      className={clsx(
        'grid grid-cols-3 gap-3 p-4 rounded-2xl',
        'bg-board-bg shadow-2xl shadow-indigo-950/80'
      )}
    >
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          isWinning={winningCells.includes(index)}
          onClick={() => onCellClick(index)}
          disabled={gameOver || cell !== null}
        />
      ))}
    </div>
  );
}
