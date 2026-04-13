# `src/` — Architecture Tour

A 5-minute read for someone picking this codebase up cold.

## Data flow at a glance

```
  localStorage ─┐
                ▼
         useAppState (reducer + persistence)
                │
                ▼
          usePomodoro  ◀── useTimer (timestamp-driven countdown)
                │
                ▼
           app/page.tsx  ──▶  TimerWidget / SettingsPanel / CutInOverlay
                │
                └── useBgm  ──▶  <audio> (loop, volume)
```

`page.tsx` is intentionally a **pure view**. All effects, timer rules, and
persistence live in hooks underneath it. If you find yourself adding a
`useEffect` to `page.tsx`, it probably belongs in `usePomodoro` instead.

## Directory map

| Path | Role |
|------|------|
| `app/` | Next.js App Router entry. `layout.tsx` wires fonts; `page.tsx` is the only route. |
| `hooks/useAppState.ts` | Reducer owning persisted settings + screen/phase flow. Persists a `PersistedSettings` subset. |
| `hooks/useTimer.ts` | Timestamp-based countdown. Drift-free across tab throttling. |
| `hooks/usePomodoro.ts` | Combines the two above + the (phase, mode) → timer-reset rule. The only place state and timer mix. |
| `hooks/useBgm.ts` | `HTMLAudioElement` wrapper. Silently no-ops if `src` is missing. |
| `lib/constants.ts` | Source of truth for durations, caps, storage key. `MODE_DURATIONS` is the table to edit when adding a new mode. |
| `lib/characters.ts` | Character roster + `getCharacter(gender, id)` lookup. |
| `lib/bgm.ts` | BGM track roster + `getBgmTrack(id)` lookup. Separate from characters so character edits don't touch audio. |
| `lib/storage.ts` | localStorage read/write. Uses `STORAGE_KEY` from constants. |
| `lib/utils.ts` | Tiny helpers (`formatTime`). |
| `components/widget/` | Compact timer UI (the "widget" screen). |
| `components/settings/` | Settings modal. |
| `components/cutin/` | Fullscreen character overlay when work completes. |
| `components/sigils/` | Per-character SVG sigils. Added via the `Sigil` lookup wrapper. |
| `components/ui/` | Shared primitives. |
| `types/index.ts` | Shared domain types (`TimerMode`, `Gender`, `Character`, etc.). |

## Common edits

**Add a new work/break mode**
1. Extend the `TimerMode` union in `types/index.ts`.
2. Add a row to `MODE_DURATIONS` in `lib/constants.ts`.
3. Add the `<button>` in `SettingsPanel.tsx`.

That's it — every duration consumer reads from the table.

**Add a new character**
1. Add an entry to `CHARACTERS[gender]` in `lib/characters.ts`.
2. Add the id to the `CharacterId` union in `types/index.ts`.
3. Optional: register a sigil in `components/sigils/index.tsx`.

**Add a new BGM track**
1. Drop the MP3 in `public/bgm/{id}.mp3`.
2. Add the entry in `lib/bgm.ts`.

A missing file causes a silent 404 — the UI stays functional.

**Change how long "あと5分" extends by**
Edit `EXTEND_SECONDS` in `lib/constants.ts`.

## Invariants worth knowing

- **Hydration gate**: `state.hydrated` is `false` until `localStorage` has
  been read. `page.tsx` renders a blank shell during that window so
  persisted settings don't flash defaults.
- **Timer reset is phase/mode keyed**: `usePomodoro` re-initializes the
  timer only when `${phase}:${mode}` changes, so navigating between
  settings/widget while the clock ticks won't clobber it.
- **Break auto-starts**: entering a break phase starts the timer without
  a tap. Work waits for a deliberate press.
- **HYDRATE is type-narrowed**: the action only accepts
  `Partial<PersistedSettings>`, so runtime state (screen, phase, session)
  can never leak in from disk.

## Desktop build (Tauri)

`next.config.ts` emits a static export to `out/`. Tauri v2 wraps that
bundle into a native app — see the top-level `README.md` for the
distribution workflow.
