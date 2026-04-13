"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Character } from "@/types";
import { Sigil } from "@/components/sigils";

/** Subscribe to the OS reduced-motion preference. Implemented via
 *  useSyncExternalStore so React stays in sync with matchMedia without
 *  violating the "no setState in effect body" rule. */
function subscribeReducedMotion(cb: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot(): boolean {
  return false;
}

interface Props {
  characters: Character[];
}

/** Auto-advance interval. Each transition plays for ~600ms so we want
 *  comfortable reading time on top of that. 3.2s feels "eyecatch fast". */
const ROTATION_MS = 3200;

/**
 * LP character showcase.
 *
 * Auto-cycles through every character. Each transition is a diagonal
 * slash wipe (see globals.css cutinSlash / cutinSceneIn / cutinTextIn /
 * cutinChipIn / cutinSigilIn) — the aesthetic is an anime eyecatch, not
 * a fade.
 *
 * Deliberately **no pause on hover** — the carousel is the content, not
 * a distraction to escape from. Manual control is via the tab row below
 * the stage. `prefers-reduced-motion` disables auto-advance and shows a
 * static frame with tab navigation only.
 */
export function CharacterShowcase({ characters }: Props) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  // Auto-advance; paused only for reduced-motion, never for hover/focus.
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % characters.length);
    }, ROTATION_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, characters.length]);

  const current = characters[index];

  return (
    <div>
      {/* ─── Stage ─────────────────────────────────
          Remounted on every `index` change via keyed wrapper so all
          entry animations play cleanly without CSS animation-reset
          hacks. */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="relative overflow-hidden rounded-2xl border border-border-subtle"
        style={{
          aspectRatio: "16 / 9",
          minHeight: 320,
          background: "var(--color-bg)",
        }}
      >
        <Scene
          key={`${current.id}-${index}`}
          character={current}
          reducedMotion={reducedMotion}
        />

        {/* Progress indicator — hairline at the bottom showing when the
            next cut will happen. Remounted per index so it restarts. */}
        {!reducedMotion && (
          <div
            key={`bar-${index}`}
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-0.5 w-full"
            style={{
              background: current.accent,
              transformOrigin: "left",
              animation: `showcaseBar ${ROTATION_MS}ms linear forwards`,
              opacity: 0.55,
            }}
          />
        )}
      </div>

      {/* ─── Tab row ──────────────────────────────
          Manual jump. Active tab is filled with the character's accent
          color, so the row doubles as a legend of world colors. */}
      <ul
        role="tablist"
        aria-label="キャラクター切り替え"
        className="mt-5 flex flex-wrap gap-1.5"
      >
        {characters.map((c, i) => {
          const active = i === index;
          return (
            <li key={c.id}>
              <button
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIndex(i)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors border"
                style={{
                  background: active ? c.accent : "transparent",
                  color: active ? "#fff" : "var(--color-text-muted)",
                  borderColor: active ? c.accent : "var(--color-border)",
                }}
              >
                {c.name}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Local keyframes — scoped to this component so globals.css stays
          focused on app-wide tokens. */}
      <style>{`
        @keyframes showcaseBar {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────────
 * Single "scene" — the current character, remounted on every swap so
 * the entry animations replay. Split out so the `key` trick above can
 * force a fresh subtree without leaking into the parent's state.
 * ──────────────────────────────────────────────── */

function Scene({
  character,
  reducedMotion,
}: {
  character: Character;
  reducedMotion: boolean;
}) {
  // When motion is reduced we still paint the full scene, just without
  // any entry animation. Users still see every character — the cycling
  // is what we disable, not the content.
  const animated = !reducedMotion;

  return (
    <>
      {/* Background plate — slide-reveals diagonally during the cut. */}
      <div
        className="absolute inset-0"
        style={{
          background: character.bg,
          animation: animated
            ? "cutinSceneIn 560ms cubic-bezier(0.2, 0.8, 0.2, 1) both"
            : undefined,
        }}
      />

      {/* Ambient radial glow — sits on top of the bg plate so the cut
          reveals both together. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 18% 85%, ${character.glow} 0%, transparent 58%)`,
          animation: animated
            ? "cutinSceneIn 560ms cubic-bezier(0.2, 0.8, 0.2, 1) 40ms both"
            : undefined,
        }}
      />

      {/* The slash — an accent-colored parallelogram that sweeps across
          left-to-right. Only shown for animated entries. */}
      {animated && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 -left-1/4 w-1/2 pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${character.accent} 45%, ${character.accentLight} 55%, transparent 100%)`,
            mixBlendMode: "screen",
            animation:
              "cutinSlash 620ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
          }}
        />
      )}

      {/* Sigil — large, in the corner, pulsing subtly after entry. */}
      <div
        aria-hidden="true"
        className="absolute top-4 right-6 md:top-8 md:right-12 w-56 h-56 md:w-80 md:h-80 pointer-events-none"
        style={{
          animation: animated
            ? "cutinSigilIn 720ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both"
            : undefined,
          opacity: animated ? undefined : 0.14,
        }}
      >
        <Sigil id={character.id} color={character.accent} />
      </div>

      {/* Text block */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
        {/* Name chip + world label */}
        <div
          className="flex items-center gap-3 mb-5"
          style={{
            animation: animated
              ? "cutinChipIn 420ms cubic-bezier(0.2, 0.8, 0.2, 1) 180ms both"
              : undefined,
          }}
        >
          <span
            className="text-xs px-2.5 py-0.5 rounded tracking-wider"
            style={{
              background: `${character.accent}2B`,
              color: character.accentLight,
            }}
          >
            {character.name}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-10"
            style={{ background: character.accent, opacity: 0.5 }}
          />
          <span
            className="text-[10px] tracking-[0.2em]"
            style={{ color: character.accentLight, opacity: 0.75 }}
          >
            {character.world}
          </span>
        </div>

        {/* Headline — the actual cut-in line. */}
        <div
          className="text-2xl md:text-[34px] font-bold leading-normal md:leading-snug max-w-2xl"
          style={{
            fontFamily: character.font,
            color: character.textColor,
            animation: animated
              ? "cutinTextIn 560ms cubic-bezier(0.2, 0.8, 0.2, 1) 240ms both"
              : undefined,
          }}
        >
          {character.line1}
          <br />
          <span style={{ color: character.accent }}>{character.line2}</span>
          {character.line2suffix}
        </div>
      </div>
    </>
  );
}
