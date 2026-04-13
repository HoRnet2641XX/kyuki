"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAppState, AppAction, AppState } from "@/hooks/useAppState";
import { useTimer } from "@/hooks/useTimer";
import { useNotification } from "@/hooks/useNotification";
import { getCharacter } from "@/lib/characters";
import { EXTEND_SECONDS, getDuration } from "@/lib/constants";

export interface PomodoroController {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  toggleTimer: () => void;
  startBreak: () => void;
  extendWork: () => void;
}

/**
 * Top-level coordinator for the pomodoro flow. Owns:
 *   1. persisted app state (via useAppState)
 *   2. the countdown timer (via useTimer)
 *   3. the rule that every (phase, mode) change must re-initialize the timer
 *      with the right duration — and auto-start if we just entered a break.
 *   4. firing a native notification when a phase completes while the window
 *      is backgrounded, so the user doesn't miss the cut-in.
 *
 * Consumers (i.e. page.tsx) get a single object and do not need to think
 * about how the two sub-hooks interact. This hook is the only place that
 * mixes state + timer concerns.
 */
export function usePomodoro(): PomodoroController {
  const [state, dispatch] = useAppState();
  const { send: sendNotification } = useNotification();

  // Snapshot the fields we need inside the completion callback so the
  // closure stays stable (dispatch is the only stable dep of useCallback).
  const stateRef = useRef(state);
  stateRef.current = state;

  const handleTimerComplete = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === "work") {
      // Character-flavored nudge — ties the OS notification to the
      // personality the user picked. Falls back gracefully when the OS
      // can't show notifications.
      const c = getCharacter(s.gender, s.selectedChar);
      sendNotification(`${c.name}からの呼び出し`, c.line1);
    } else {
      sendNotification("休憩おわり", "次のポモドーロ、はじめよう。");
    }
    dispatch({ type: "TIMER_COMPLETE" });
  }, [dispatch, sendNotification]);

  const timer = useTimer({ onComplete: handleTimerComplete });

  const totalTime = getDuration(state.mode, state.phase);

  // Re-initialize the timer whenever phase or mode changes. A ref-keyed
  // guard prevents us from clobbering an already-ticking timer during
  // unrelated re-renders (e.g. switching screens within the same phase).
  // Break auto-starts so the user isn't forced into an extra tap after the
  // cut-in; work waits for a deliberate press.
  const lastKeyRef = useRef<string>("");
  useEffect(() => {
    if (!state.hydrated) return;
    const key = `${state.phase}:${state.mode}`;
    if (lastKeyRef.current === key) return;
    lastKeyRef.current = key;

    timer.reset(getDuration(state.mode, state.phase));
    if (state.phase === "break") timer.start();
    // timer methods are stable useCallbacks, so excluding them from deps
    // avoids an effect loop without losing correctness.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.hydrated, state.phase, state.mode]);

  const startBreak = useCallback(() => {
    dispatch({ type: "START_BREAK" });
  }, [dispatch]);

  const extendWork = useCallback(() => {
    dispatch({ type: "EXTEND_WORK" });
    // Extension is always a flat EXTEND_SECONDS of extra work, regardless
    // of mode — the button is a nudge, not a second full work session.
    timer.reset(EXTEND_SECONDS);
    timer.start();
  }, [dispatch, timer]);

  return {
    state,
    dispatch,
    timeLeft: timer.timeLeft,
    totalTime,
    isRunning: timer.isRunning,
    toggleTimer: timer.toggle,
    startBreak,
    extendWork,
  };
}
