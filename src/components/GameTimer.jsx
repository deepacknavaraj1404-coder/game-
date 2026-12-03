import React from 'react';
import { formatTime } from '../hooks/useGameTimer';

/**
 * Displays the countdown timer, current highlighted target number,
 * and overall progress indicator (e.g., 12/40).
 */
export function GameTimer({
  timeLeft,
  totalDuration,
  targetNumber,
  completedCount,
  totalNumbers,
  gameStatus,
  feedbackMessage,
}) {
  const isLowTime = gameStatus === 'playing' && timeLeft <= 15 && timeLeft > 0;
  const timeProgressPercent = Math.max(0, (timeLeft / totalDuration) * 100);
  const numberProgressPercent = (completedCount / totalNumbers) * 100;

  return (
    <section className="hud-panel" aria-label="Game status">
      <div className="hud-cards">
        {/* Countdown Timer Card */}
        <div className={`hud-card ${isLowTime ? 'hud-card--urgent' : ''}`}>
          <span className="hud-label">Time Left</span>
          <span className="hud-value hud-mono" data-testid="timer-display">
            {formatTime(timeLeft)}
          </span>
          <div className="hud-bar-track" aria-hidden="true">
            <div
              className="hud-bar-fill hud-bar-fill--timer"
              style={{ width: `${timeProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Highlighted Next Target Card */}
        <div className="hud-card hud-card--target">
          <span className="hud-label">Next Number</span>
          <span className="hud-value hud-target-badge" data-testid="target-display">
            {completedCount >= totalNumbers ? '40 ✓' : targetNumber}
          </span>
          <span className="hud-hint">
            {gameStatus === 'idle'
              ? 'Press Start to begin'
              : gameStatus === 'playing'
                ? `Click ${targetNumber} on the rings`
                : gameStatus === 'won'
                  ? 'All numbers found!'
                  : 'Time expired'}
          </span>
        </div>

        {/* Progress Indicator Card */}
        <div className="hud-card">
          <span className="hud-label">Progress</span>
          <span className="hud-value hud-mono" data-testid="progress-display">
            {completedCount}/{totalNumbers}
          </span>
          <div className="hud-bar-track" aria-hidden="true">
            <div
              className="hud-bar-fill hud-bar-fill--progress"
              style={{ width: `${numberProgressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Subtle feedback toast when an incorrect number is clicked */}
      <div
        className={`feedback-strip ${feedbackMessage ? 'feedback-strip--visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {feedbackMessage || '\u00A0'}
      </div>
    </section>
  );
}
