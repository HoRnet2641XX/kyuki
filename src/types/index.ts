// ─── Timer Modes ───
export type TimerMode = "25/5" | "90/20";

export type TimerPhase = "work" | "break";

// ─── Character System ───
export type Gender = "female" | "male";

export type CharacterId =
  | "mesugaki"
  | "tsundere_f"
  | "oneesan"
  | "iyashi"
  | "chijo"
  | "inu"
  | "tsundere_m"
  | "oraora"
  | "shinshi"
  | "shitsuji";

export interface Character {
  id: CharacterId;
  name: string;
  world: string;
  accent: string;
  accentLight: string;
  bg: string;
  textColor: string;
  glow: string;
  /** CSS font-family value. Prefer referencing a token like `var(--font-jp-mincho)`. */
  font: string;
  line1: string;
  line2: string;
  line2suffix: string;
  btnColor: string;
  btnTextColor: string;
  /** Optional sprite image (placed in /public). Falls back to a silhouette when absent. */
  sprite?: string;
}

// ─── BGM ───
export interface BgmTrack {
  id: string;
  name: string;
  sub: string;
  /** Optional audio file URL. When undefined, the BGM bar is visual-only. */
  src?: string;
}

// ─── App State ───
export type Screen = "widget" | "settings" | "cutin";
