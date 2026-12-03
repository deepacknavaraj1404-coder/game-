import React from 'react';

/**
 * Displays the ORBIT 40 title, concise instructions,
 * and Start / Restart controls.
 */
export function GameHeader({ gameStatus, onStart, onRestart }) {
  const isIdle = gameStatus === 'idle';
  const isPlaying = gameStatus === 'playing';

  return (
    <header className="game-header">
      <div className="brand-block">
        <div className="brand-badge" aria-hidden="true">
          <span className="brand-dot dot-purple" />
          <span className="brand-dot dot-orange" />
          <span className="brand-dot dot-cyan" />
          <span className="brand-dot dot-pink" />
          <span className="brand-dot dot-yellow" />
        </div>
        <div>
          <h1 className="game-title">ORBIT 40</h1>
          <p className="game-subtitle">
            Find and click numbers <strong>1 to 40</strong> in ascending order across the rotating rings.
          </p>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onStart}
          disabled={isPlaying}
        >
          Start Game
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onRestart}
          disabled={isIdle}
        >
          Restart Game
        </button>
      </div>
    </header>
  );
}
