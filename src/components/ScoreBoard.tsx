import clsx from 'clsx';
import type { Player, GameStatus } from '@/types';

type ScoreBoardProps = {
  scores: Record<Player, number>;
  draws: number;
  currentPlayer: Player;
  status: GameStatus;
};

export default function ScoreBoard({ scores, draws, currentPlayer, status }: ScoreBoardProps) {
  return (
    <div className="flex gap-3 mb-6">
      <ScoreCard
        label="Player X"
        score={scores['X']}
        color="x"
        isActive={currentPlayer === 'X' && status === 'playing'}
      />
      <ScoreCard
        label="Draws"
        score={draws}
        color="neutral"
        isActive={false}
      />
      <ScoreCard
        label="Player O"
        score={scores['O']}
        color="o"
        isActive={currentPlayer === 'O' && status === 'playing'}
      />
    </div>
  );
}

type ScoreCardProps = {
  label: string;
  score: number;
  color: 'x' | 'o' | 'neutral';
  isActive: boolean;
};

function ScoreCard({ label, score, color, isActive }: ScoreCardProps) {
  return (
    <div
      className={clsx(
        'flex-1 flex flex-col items-center py-3 px-2 rounded-xl transition-all duration-300',
        {
          'bg-indigo-800/80 ring-2 ring-x shadow-lg shadow-x/20': color === 'x' && isActive,
          'bg-indigo-900/60 ring-1 ring-indigo-700': color === 'x' && !isActive,
          'bg-pink-800/80 ring-2 ring-o shadow-lg shadow-o/20': color === 'o' && isActive,
          'bg-indigo-900/60 ring-1 ring-indigo-700': color === 'o' && !isActive,
          'bg-indigo-900/60 ring-1 ring-indigo-700': color === 'neutral',
        }
      )}
    >
      <span
        className={clsx('text-xs font-semibold uppercase tracking-wider mb-1', {
          'text-x': color === 'x',
          'text-o': color === 'o',
          'text-indigo-400': color === 'neutral',
        })}
      >
        {label}
      </span>
      <span
        className={clsx('text-3xl font-black', {
          'text-x': color === 'x',
          'text-o': color === 'o',
          'text-white': color === 'neutral',
        })}
      >
        {score}
      </span>
    </div>
  );
}
