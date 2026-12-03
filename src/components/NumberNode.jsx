import React from 'react';

/**
 * Renders an individual clickable number positioned along its parent orbit.
 *
 * Transform separation:
 * - `.number-node` positions the node at polar coordinates (x%, y%) and centers it.
 * - `.number-node-counter-rotator` counter-rotates at the exact inverse speed of the
 *   parent orbit so the number stays upright and readable while moving.
 * - `.number-node-button` handles hover, active, completed, and wrong-click feedback.
 */
export function NumberNode({
  value,
  angleDeg,
  orbitColor,
  orbitFillSoft,
  direction,
  durationSeconds,
  isAnimating,
  isPlaying,
  isCompleted,
  isWrong,
  onSelect,
}) {
  // Convert polar angle to percentage coordinates along the orbit border (radius = 50%)
  const angleRad = (angleDeg * Math.PI) / 180;
  const leftPercent = 50 + 50 * Math.cos(angleRad);
  const topPercent = 50 + 50 * Math.sin(angleRad);

  // Counter-rotation must oppose the parent orbit's spin direction
  const counterAnimationName = direction === 'cw' ? 'spin-ccw' : 'spin-cw';

  const nodeStyle = {
    left: `${leftPercent.toFixed(4)}%`,
    top: `${topPercent.toFixed(4)}%`,
  };

  const rotatorStyle = {
    animationName: counterAnimationName,
    animationDuration: `${durationSeconds}s`,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    animationPlayState: isAnimating ? 'running' : 'paused',
  };

  const buttonStyle = {
    '--node-accent': orbitColor,
    '--node-soft': orbitFillSoft,
  };

  const classNames = [
    'number-node-button',
    isCompleted ? 'is-completed' : '',
    isWrong ? 'is-wrong' : '',
    !isPlaying ? 'is-disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="number-node" style={nodeStyle}>
      <div className="number-node-counter-rotator" style={rotatorStyle}>
        <button
          type="button"
          className={classNames}
          style={buttonStyle}
          onClick={() => onSelect(value)}
          disabled={!isPlaying || isCompleted}
          aria-label={`Number ${value}${isCompleted ? ', completed' : ''}`}
          data-number={value}
        >
          <span className="number-node-label">{value}</span>
        </button>
      </div>
    </div>
  );
}
