import { TimerMode, TimerPhase } from "@/types";

/**
 * Pomodoros completed before the session-dot row resets. Matches the number
 * of dots rendered in TimerWidget, and is the conventional "long break"
 * threshold in the original pomodoro technique.
 */
export const SESSION_CAP = 4;

/** Default BGM volume on first launch (0–1). */
export const DEFAULT_VOLUME = 0.5;

/**
 * Duration of an extension when the user picks "あと5分…" on the cut-in.
 * Flat for both modes — the point of the extend button is a small nudge,
 * not a second full work session.
 */
export const EXTEND_SECONDS = 5 * 60;

/**
 * localStorage key for persisted settings. Suffix the version when the shape
 * of PersistedSettings changes incompatibly, so old data won't parse as
 * malformed new data.
 */
export const STORAGE_KEY = "pomodoro:settings:v1";

/**
 * Single source of truth for how long each phase lasts in each mode. To add
 * a new TimerMode, extend the TimerMode union and add one row here — every
 * duration consumer derives from this table.
 */
export const MODE_DURATIONS: Record<TimerMode, Record<TimerPhase, number>> = {
  "25/5": { work: 25 * 60, break: 5 * 60 },
  "90/20": { work: 90 * 60, break: 20 * 60 },
};

/** Convenience reader; equivalent to `MODE_DURATIONS[mode][phase]`. */
export function getDuration(mode: TimerMode, phase: TimerPhase): number {
  return MODE_DURATIONS[mode][phase];
}
