"use client";

import { useReducer, useEffect } from "react";
import { CharacterId, Gender, Screen, TimerMode, TimerPhase } from "@/types";
import { CHARACTERS } from "@/lib/characters";
import { DEFAULT_BGM_ID } from "@/lib/bgm";
import { DEFAULT_VOLUME, SESSION_CAP } from "@/lib/constants";
import { loadSettings, saveSettings, PersistedSettings } from "@/lib/storage";

export interface AppState {
  // Persisted settings
  gender: Gender;
  selectedChar: CharacterId;
  mode: TimerMode;
  bgmId: string;
  /** BGM volume, 0–1. */
  volume: number;
  // Runtime state
  screen: Screen;
  phase: TimerPhase;
  session: number;
  // True once localStorage has been read on the client — UI should not render
  // timer values until this is set, to avoid a flash of default state.
  hydrated: boolean;
}

export type AppAction =
  // HYDRATE only carries persisted settings — runtime state (screen/phase/
  // session/hydrated) is reset every launch and should never come from disk.
  | { type: "HYDRATE"; payload: Partial<PersistedSettings> }
  | { type: "SET_GENDER"; gender: Gender }
  | { type: "SET_CHAR"; char: CharacterId }
  | { type: "SET_MODE"; mode: TimerMode }
  | { type: "SET_BGM"; bgmId: string }
  | { type: "SET_VOLUME"; volume: number }
  | { type: "SET_SCREEN"; screen: Screen }
  | { type: "TIMER_COMPLETE" }
  | { type: "START_BREAK" }
  | { type: "EXTEND_WORK" };

const initialState: AppState = {
  gender: "female",
  selectedChar: "mesugaki",
  mode: "25/5",
  bgmId: DEFAULT_BGM_ID,
  volume: DEFAULT_VOLUME,
  screen: "widget",
  phase: "work",
  session: 0,
  hydrated: false,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload, hydrated: true };

    case "SET_GENDER": {
      // Reset the selected character when switching gender, so we never
      // leave the picker on an id that no longer exists in the list.
      const nextChar = CHARACTERS[action.gender][0].id;
      return { ...state, gender: action.gender, selectedChar: nextChar };
    }

    case "SET_CHAR":
      return { ...state, selectedChar: action.char };

    case "SET_MODE":
      return { ...state, mode: action.mode };

    case "SET_BGM":
      return { ...state, bgmId: action.bgmId };

    case "SET_VOLUME":
      // Clamp to [0, 1] so the slider can't push the audio element into an
      // invalid range regardless of input path.
      return {
        ...state,
        volume: Math.max(0, Math.min(1, action.volume)),
      };

    case "SET_SCREEN":
      return { ...state, screen: action.screen };

    case "TIMER_COMPLETE":
      // Work phase → show the cut-in overlay and wait for user action.
      // Break phase → quietly return to work, increment session counter.
      if (state.phase === "work") {
        return { ...state, screen: "cutin" };
      }
      return {
        ...state,
        phase: "work",
        screen: "widget",
        session: Math.min(state.session + 1, SESSION_CAP),
      };

    case "START_BREAK":
      return { ...state, phase: "break", screen: "widget" };

    case "EXTEND_WORK":
      // Phase stays `work`; caller resets the timer to an extension length.
      return { ...state, screen: "widget" };

    default:
      return state;
  }
}

/**
 * Reducer that owns all app state and transparently persists the subset that
 * should survive reloads. Timer values themselves live in useTimer — this
 * hook only cares about user preferences and the screen/phase flow.
 */
export function useAppState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate from localStorage after mount. We intentionally do not use lazy
  // initial state because loadSettings() touches `window`.
  useEffect(() => {
    const persisted = loadSettings();
    if (persisted) {
      dispatch({
        type: "HYDRATE",
        payload: {
          gender: persisted.gender,
          selectedChar: persisted.selectedChar,
          mode: persisted.mode,
          bgmId: persisted.bgmId,
          // Older persisted blobs may predate the volume field — fall back
          // to the default rather than NaN-ing the audio element.
          volume:
            typeof persisted.volume === "number"
              ? persisted.volume
              : DEFAULT_VOLUME,
        },
      });
    } else {
      dispatch({ type: "HYDRATE", payload: {} });
    }
  }, []);

  // Persist whenever a settings field changes (but not runtime state).
  useEffect(() => {
    if (!state.hydrated) return;
    saveSettings({
      gender: state.gender,
      selectedChar: state.selectedChar,
      mode: state.mode,
      bgmId: state.bgmId,
      volume: state.volume,
    });
  }, [
    state.hydrated,
    state.gender,
    state.selectedChar,
    state.mode,
    state.bgmId,
    state.volume,
  ]);

  return [state, dispatch] as const;
}
