import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  GAME_DURATION,
  TOTAL_NUMBERS,
  generateOrbitLayout,
} from './data/gameConfig';
import { useGameTimer } from './hooks/useGameTimer';
import { GameHeader } from './components/GameHeader';
import { GameTimer } from './components/GameTimer';
import { GameBoard } from './components/GameBoard';
import { GameResult } from './components/GameResult';

export default function App() {
  const [gameStatus, setGameStatus] = useState('idle'); // 'idle' | 'playing' | 'won' | 'lost'
  const [orbits, setOrbits] = useState(() => generateOrbitLayout());
  const [completedNumbers, setCompletedNumbers] = useState(() => new Set());
  const [wrongNumber, setWrongNumber] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [roundKey, setRoundKey] = useState(0);

  const wrongTimeoutRef = useRef(null);
  const feedbackTimeoutRef = useRef(null);

  const clearFeedbackTimers = useCallback(() => {
    if (wrongTimeoutRef.current) {
      clearTimeout(wrongTimeoutRef.current);
      wrongTimeoutRef.current = null;
    }
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
      feedbackTimeoutRef.current = null;
    }
  }, []);

  // Clean up any active feedback timeouts on unmount
  useEffect(() => {
    return () => clearFeedbackTimers();
  }, [clearFeedbackTimers]);

  const handleTimeUp = useCallback(() => {
    setGameStatus((prev) => (prev === 'playing' ? 'lost' : prev));
  }, []);

  const { timeLeft, resetTimer } = useGameTimer(
    GAME_DURATION,
    gameStatus === 'playing',
    handleTimeUp
  );

  const completedCount = completedNumbers.size;
  const targetNumber = completedCount + 1;

  const startNewRound = useCallback(() => {
    clearFeedbackTimers();
    setOrbits(generateOrbitLayout());
    setCompletedNumbers(new Set());
    setWrongNumber(null);
    setFeedbackMessage('');
    setMistakes(0);
    resetTimer();
    setRoundKey((prev) => prev + 1);
    setGameStatus('playing');
  }, [clearFeedbackTimers, resetTimer]);

  const handleSelectNumber = useCallback(
    (clickedValue) => {
      if (gameStatus !== 'playing') {
        return;
      }

      if (clickedValue === targetNumber) {
        // Correct number selected: mark completed and advance target
        const updated = new Set(completedNumbers);
        updated.add(clickedValue);
        setCompletedNumbers(updated);
        setWrongNumber(null);
        setFeedbackMessage('');

        if (updated.size >= TOTAL_NUMBERS) {
          setGameStatus('won');
        }
      } else {
        // Incorrect number selected: keep progress unchanged and show subtle feedback
        setMistakes((prev) => prev + 1);
        setWrongNumber(clickedValue);
        setFeedbackMessage(`Clicked ${clickedValue} — find ${targetNumber} next`);

        clearFeedbackTimers();
        wrongTimeoutRef.current = setTimeout(() => {
          setWrongNumber(null);
        }, 420);
        feedbackTimeoutRef.current = setTimeout(() => {
          setFeedbackMessage('');
        }, 1400);
      }
    },
    [gameStatus, targetNumber, completedNumbers, clearFeedbackTimers]
  );

  const elapsedSeconds = GAME_DURATION - timeLeft;
  const score =
    gameStatus === 'won'
      ? Math.max(100, 1000 + timeLeft * 25 - mistakes * 15)
      : 0;

  return (
    <div className="app-shell">
      <div className="app-container">
        <GameHeader
          gameStatus={gameStatus}
          onStart={startNewRound}
          onRestart={startNewRound}
        />

        <GameTimer
          timeLeft={timeLeft}
          totalDuration={GAME_DURATION}
          targetNumber={targetNumber}
          completedCount={completedCount}
          totalNumbers={TOTAL_NUMBERS}
          gameStatus={gameStatus}
          feedbackMessage={feedbackMessage}
        />

        <GameBoard
          key={roundKey}
          orbits={orbits}
          gameStatus={gameStatus}
          targetNumber={targetNumber}
          completedNumbers={completedNumbers}
          wrongNumber={wrongNumber}
          onSelectNumber={handleSelectNumber}
          onStart={startNewRound}
        />
      </div>

      <GameResult
        gameStatus={gameStatus}
        completedCount={completedCount}
        totalNumbers={TOTAL_NUMBERS}
        elapsedSeconds={elapsedSeconds}
        mistakes={mistakes}
        score={score}
        onPlayAgain={startNewRound}
      />
    </div>
  );
}
