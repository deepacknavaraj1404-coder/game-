import React from 'react';
import { Orbit } from './Orbit';

/**
 * Square responsive game board holding the concentric rotating orbits
 * and a minimalist center target dial.
 */
export function GameBoard({
  orbits,
  gameStatus,
  targetNumber,
  completedNumbers,
  wrongNumber,
  onSelectNumber,
  onStart,
}) {
  const isPlaying = gameStatus === 'playing';
  // Orbit animations run only during active gameplay and stop on win/loss/idle
  const isAnimating = isPlaying;

  return (
    <main className="board-stage">
      <div className="game-board" role="region" aria-label="Orbit 40 game board">
        {/* Decorative outermost subtle halo */}
        <div className="board-ambient-ring" aria-hidden="true" />

        {/* Concentric rotating orbits */}
        {orbits.map((orbit) => (
          <Orbit
            key={orbit.id}
            orbit={orbit}
            isAnimating={isAnimating}
            isPlaying={isPlaying}
            completedNumbers={completedNumbers}
            wrongNumber={wrongNumber}
            onSelectNumber={onSelectNumber}
          />
        ))}

        {/* Inner center hub highlighting the next target number */}
        <div className="board-center-hub" aria-hidden="true">
          {gameStatus === 'idle' ? (
            <button
              type="button"
              className="center-start-btn"
              onClick={onStart}
              tabIndex={-1}
            >
              <span className="center-hub-kicker">READY</span>
              <span className="center-hub-action">START</span>
            </button>
          ) : (
            <div className="center-target-readout">
              <span className="center-hub-kicker">FIND</span>
              <span className="center-hub-number">
                {gameStatus === 'won' ? '✓' : targetNumber}
              </span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
