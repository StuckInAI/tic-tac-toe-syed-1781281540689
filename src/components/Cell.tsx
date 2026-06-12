import clsx from 'clsx';
import type { CellValue } from '@/types';

type CellProps = {
  value: CellValue;
  isWinning: boolean;
  onClick: () => void;
  disabled: boolean;
};

export default function Cell({ value, isWinning, onClick, disabled }: CellProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'aspect-square flex items-center justify-center rounded-xl text-5xl font-black',
        'transition-all duration-200 select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400',
        {
          'bg-win-cell shadow-lg shadow-indigo-500/30 scale-105': isWinning,
          'bg-cell-bg hover:bg-cell-hover cursor-pointer': !disabled && !isWinning,
          'bg-cell-bg cursor-default': disabled && !isWinning,
        }
      )}
    >
      {value === 'X' && (
        <span
          className={clsx(
            'text-x drop-shadow-md',
            isWinning && 'animate-pulse'
          )}
        >
          X
        </span>
      )}
      {value === 'O' && (
        <span
          className={clsx(
            'text-o drop-shadow-md',
            isWinning && 'animate-pulse'
          )}
        >
          O
        </span>
      )}
    </button>
  );
}
