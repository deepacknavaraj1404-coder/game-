import React from 'react';
import { NumberNode } from './NumberNode';

/**
 * Renders a single concentric circular orbit ring that rotates independently
 * clockwise or anticlockwise via smooth CSS keyframes.
 */
export function Orbit({
  orbit,
  isAnimating,
  isPlaying,
  completedNumbers,
  wrongNumber,
  onSelectNumber,
}) {
  const {
    id,
    diameterPercent,
    direction,
    durationSeconds,
    color,
    fillSoft,
    nodes,
  } = orbit;

  const animationName = direction === 'cw' ? 'orbit-spin-cw' : 'orbit-spin-ccw';

  const orbitStyle = {
    width: `${diameterPercent}%`,
    height: `${diameterPercent}%`,
    borderColor: color,
    animationName,
    animationDuration: `${durationSeconds}s`,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    animationPlayState: isAnimating ? 'running' : 'paused',
  };

  return (
    <div className="orbit-ring" style={orbitStyle} data-orbit-id={id}>
      {nodes.map((node) => (
        <NumberNode
          key={node.value}
          value={node.value}
          angleDeg={node.angleDeg}
          orbitColor={color}
          orbitFillSoft={fillSoft}
          direction={direction}
          durationSeconds={durationSeconds}
          isAnimating={isAnimating}
          isPlaying={isPlaying}
          isCompleted={completedNumbers.has(node.value)}
          isWrong={wrongNumber === node.value}
          onSelect={onSelectNumber}
        />
      ))}
    </div>
  );
}
