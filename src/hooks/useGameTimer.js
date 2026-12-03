import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook managing the 90-second countdown timer.
 * Starts only when `isRunning` is true, ticks every 1000ms,
 * and cleans up its interval automatically on pause, reset, or unmount.
 *
 * @param {number} initialSeconds - Total countdown duration (default 90)
 * @param {boolean} isRunning - Whether the countdown should actively tick
 * @param {Function} onTimeUp - Callback fired once when time reaches 0
 */
export function useGameTimer(initialSeconds, isRunning, onTimeUp) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    // Cleanup interval when game stops, resets, or unmounts
    return () => clearInterval(intervalId);
  }, [isRunning]);

  // Trigger onTimeUp cleanly when timeLeft hits 0 while running
  useEffect(() => {
    if (isRunning && timeLeft === 0 && onTimeUp) {
      onTimeUp();
    }
  }, [isRunning, timeLeft, onTimeUp]);

  const resetTimer = useCallback(() => {
    setTimeLeft(initialSeconds);
  }, [initialSeconds]);

  return { timeLeft, resetTimer };
}

/**
 * Formats seconds as MM:SS (e.g., 90 -> "01:30").
 */
export function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
