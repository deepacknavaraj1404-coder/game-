import React from 'react';
import { formatTime } from '../hooks/useGameTimer';

/**
 * End-of-game modal overlay shown on Victory (all 40 numbers found)
 * or Game Over (90-second timer reached 0).
 */
export function GameResult({
  gameStatus,
  completedCount,
  totalNumbers,
  elapsedSeconds,
  mistakes,
  score,
  onPlayAgain,
}) {
  if (gameStatus !== 'won' && gameStatus !== 'lost') {
    return null;
  }

  const isWin = gameStatus === 'won';
  const totalAttempts = completedCount + mistakes;
  const accuracy =
    totalAttempts > 0 ? Math.round((completedCount / totalAttempts) * 100) : 100;

  return (
    <div
      className="result-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-title"
    >
      <div className={`result-card ${isWin ? 'result-card--won' : 'result-card--lost'}`}>
        <div className="result-badge" aria-hidden="true">
          {isWin ? '40 / 40' : `${completedCount} / ${totalNumbers}`}
        </div>

        <h2 id="result-title" className="result-title">
          {isWin ? 'Orbit Complete!' : "Time's Up!"}
        </h2>

        <p className="result-message">
          {isWin
            ? 'You tracked down every number from 1 to 40 across the spinning rings.'
            : `You found ${completedCount} out of ${totalNumbers} numbers before the 90-second clock ran out.`}
        </p>

        <div className="result-stats">
          {isWin ? (
            <>
              <div className="result-stat">
                <span className="result-stat-label">Completion Time</span>
                <span className="result-stat-value hud-mono">
                  {formatTime(elapsedSeconds)}
                </span>
              </div>
              <div className="result-stat">
                <span className="result-stat-label">Score</span>
                <span className="result-stat-value hud-mono">{score}</span>
              </div>
              <div className="result-stat">
                <span className="result-stat-label">Accuracy</span>
                <span className="result-stat-value hud-mono">{accuracy}%</span>
              </div>
            </>
          ) : (
            <>
              <div className="result-stat">
                <span className="result-stat-label">Numbers Found</span>
                <span className="result-stat-value hud-mono">
                  {completedCount} / {totalNumbers}
                </span>
              </div>
              <div className="result-stat">
                <span className="result-stat-label">Accuracy</span>
                <span className="result-stat-value hud-mono">{accuracy}%</span>
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          className="btn btn-primary btn-play-again"
          onClick={onPlayAgain}
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
