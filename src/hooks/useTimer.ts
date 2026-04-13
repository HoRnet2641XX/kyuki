"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseTimerOptions {
  onComplete: () => void;
}

interface UseTimerReturn {
  timeLeft: number;
  isRunning: boolean;
  start: () => void;
  pause: () => void;
  reset: (newTime: number) => void;
  toggle: () => void;
}

/**
 * Countdown timer driven by wall-clock timestamps.
 *
 * The previous implementation decremented a counter inside setInterval, which
 * drifts whenever the tab is backgrounded (browsers throttle timers to >=1s)
 * or the event loop is busy. Over a 25-minute pomodoro this accumulates to
 * several seconds of error. Here we store the deadline as `endAt` and compute
 * remaining time from Date.now() on every tick, so drift is bounded by the
 * tick interval (250ms) regardless of throttling.
 *
 * The caller must always call `reset(seconds)` with an explicit duration —
 * this decouples the hook from parent duration state and keeps the returned
 * functions stable across re-renders.
 */
export function useTimer({ onComplete }: UseTimerOptions): UseTimerReturn {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const endAtRef = useRef<number | null>(null);
  const remainingRef = useRef(0);
  const onCompleteRef = useRef(onComplete);

  // Keep the completion callback ref in sync outside of render so we always
  // call the latest closure when the interval fires.
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!isRunning) return;

    // Compute deadline from whatever remaining time was captured on pause
    // (or from a fresh reset).
    endAtRef.current = Date.now() + remainingRef.current * 1000;

    const tick = () => {
      const end = endAtRef.current;
      if (end == null) return;
      const msLeft = end - Date.now();
      const secondsLeft = Math.max(0, Math.ceil(msLeft / 1000));
      setTimeLeft(secondsLeft);
      remainingRef.current = secondsLeft;
      if (secondsLeft <= 0) {
        endAtRef.current = null;
        setIsRunning(false);
        onCompleteRef.current();
      }
    };

    tick();
    const intervalId = window.setInterval(tick, 250);

    // When the tab regains focus, tick immediately so the display catches up
    // without waiting up to 250ms.
    const handleVisibility = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
      // Capture remaining time so a subsequent start() can resume correctly.
      if (endAtRef.current != null) {
        const sLeft = Math.max(
          0,
          Math.ceil((endAtRef.current - Date.now()) / 1000),
        );
        remainingRef.current = sLeft;
        setTimeLeft(sLeft);
        endAtRef.current = null;
      }
    };
  }, [isRunning]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const toggle = useCallback(() => setIsRunning((prev) => !prev), []);
  const reset = useCallback((newTime: number) => {
    setIsRunning(false);
    endAtRef.current = null;
    remainingRef.current = newTime;
    setTimeLeft(newTime);
  }, []);

  return { timeLeft, isRunning, start, pause, reset, toggle };
}
