import { CharacterId, Gender, TimerMode } from "@/types";
import { STORAGE_KEY } from "./constants";

export interface PersistedSettings {
  gender: Gender;
  selectedChar: CharacterId;
  mode: TimerMode;
  bgmId: string;
  /** BGM volume, 0–1. Persisted so users keep their preferred level. */
  volume: number;
}

/**
 * Load persisted settings. Returns null on first visit, SSR, or corrupt data.
 * Consumers should merge the result into their initial reducer state via a
 * post-mount HYDRATE action (see useAppState).
 */
export function loadSettings(): PersistedSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedSettings;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSettings(settings: PersistedSettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore quota and privacy-mode errors — persistence is best-effort.
  }
}
