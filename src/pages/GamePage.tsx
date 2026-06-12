import { useGame } from '@/hooks/useGame';
import Board from '@/components/Board';
import ScoreBoard from '@/components/ScoreBoard';
import StatusDisplay from '@/components/StatusDisplay';
import { RotateCcw, RefreshCw } from 'lucide-react';

export default function GamePage() {
  const { gameState, makeMove, resetGame, resetAll } = useGame();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold tracking-tight mb-2 drop-shadow-lg">
            <span className="text-x">Tic</span>
            <span className="text-white"> · </span>
            <span className="text-o">Tac</span>
            <span className="text-white"> · </span>
            <span className="text-x">Toe</span>
          </h1>
          <p className="text-indigo-200 text-sm tracking-widest uppercase font-semibold drop-shadow">
            Two Player Game
          </p>
        </div>

        {/* Score Board */}
        <ScoreBoard
          scores={gameState.scores}
          draws={gameState.draws}
          currentPlayer={gameState.currentPlayer}
          status={gameState.status}
        />

        {/* Status Display */}
        <StatusDisplay
          status={gameState.status}
          winner={gameState.winner}
          currentPlayer={gameState.currentPlayer}
        />

        {/* Board */}
        <Board
          board={gameState.board}
          winningCells={gameState.winningCells}
          onCellClick={makeMove}
          gameOver={gameState.status !== 'playing'}
        />

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={resetGame}
            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600/90 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-900/50 backdrop-blur-sm"
          >
            <RotateCcw size={18} />
            New Round
          </button>
          <button
            onClick={resetAll}
            className="flex-1 flex items-center justify-center gap-2 bg-slate-700/80 hover:bg-slate-600 active:bg-slate-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg backdrop-blur-sm"
          >
            <RefreshCw size={18} />
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
}
