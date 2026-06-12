import clsx from 'clsx';
import type { Player, GameStatus } from '@/types';

type StatusDisplayProps = {
  status: GameStatus;
  winner: Player | null;
  currentPlayer: Player;
};

export default function StatusDisplay({ status, winner, currentPlayer }: StatusDisplayProps) {
  let message = '';
  let subMessage = '';

  if (status === 'won' && winner) {
    message = `Player ${winner} Wins!`;
    subMessage = '🎉 Congratulations!';
  } else if (status === 'draw') {
    message = "It's a Draw!";
    subMessage = "Well played by both!";
  } else {
    message = `Player ${currentPlayer}'s Turn`;
    subMessage = 'Choose your square';
  }

  return (
    <div
      className={clsx(
        'text-center mb-5 py-3 px-4 rounded-xl transition-all duration-300',
        {
          'bg-x/10 border border-x/30': status === 'won' && winner === 'X',
          'bg-o/10 border border-o/30': status === 'won' && winner === 'O',
          'bg-white/5 border border-white/10': status === 'draw',
          'bg-indigo-900/30 border border-indigo-700/30': status === 'playing',
        }
      )}
    >
      <p
        className={clsx('text-xl font-bold', {
          'text-x': (status === 'playing' && currentPlayer === 'X') || (status === 'won' && winner === 'X'),
          'text-o': (status === 'playing' && currentPlayer === 'O') || (status === 'won' && winner === 'O'),
          'text-white': status === 'draw',
        })}
      >
        {message}
      </p>
      <p className="text-indigo-300 text-sm mt-0.5">{subMessage}</p>
    </div>
  );
}
