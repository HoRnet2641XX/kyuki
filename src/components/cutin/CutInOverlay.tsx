"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Character, TimerMode } from "@/types";
import { Sigil } from "@/components/sigils";
import { formatTime } from "@/lib/utils";
import { getDuration } from "@/lib/constants";

interface CutInOverlayProps {
  character: Character;
  mode: TimerMode;
  onStartBreak: () => void;
  onExtend: () => void;
}

export function CutInOverlay({
  character,
  mode,
  onStartBreak,
  onExtend,
}: CutInOverlayProps) {
  const breakDuration = getDuration(mode, "break");
  const workLabel = mode === "25/5" ? "25分の作業完了" : "90分のディープワーク完了";

  // Auto-focus the primary action so keyboard users can press Enter
  // immediately. Escape also starts the break (the "safe" default).
  const primaryBtnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    primaryBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onStartBreak();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onStartBreak]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cutin-title"
      className="fixed inset-0 z-50 overflow-hidden animate-cutin-enter"
      style={{ background: character.bg }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 25% 75%, ${character.glow} 0%, transparent 55%)`,
        }}
      />

      {/* Texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.4) 3px, rgba(255,255,255,0.4) 4px)",
        }}
      />

      {/* Sigil */}
      <div
        aria-hidden="true"
        className="absolute top-2 right-4 w-50 h-50 opacity-[0.07] z-1 animate-sigil-pulse"
      >
        <Sigil id={character.id} color={character.accent} />
      </div>

      {/* Content */}
      <div className="relative z-2 flex h-full">
        {/* Character area */}
        <div className="flex-[0_0_40%] flex items-end justify-center">
          {character.sprite ? (
            <Image
              src={character.sprite}
              alt=""
              aria-hidden="true"
              width={240}
              height={400}
              unoptimized
              className="w-60 h-100 object-cover object-bottom"
            />
          ) : (
            <CharacterSilhouette character={character} />
          )}
        </div>

        {/* Text area */}
        <div className="flex-1 flex flex-col justify-center pr-8 gap-4">
          {/* Character tag */}
          <span
            className="font-body text-xs px-3 py-1 rounded self-start"
            style={{
              background: `${character.accent}2B`,
              color: character.accentLight,
            }}
          >
            {character.name}
          </span>

          {/* Voice text */}
          <div
            id="cutin-title"
            className="text-2xl font-bold leading-[1.7] tracking-wide"
            style={{ fontFamily: character.font, color: character.textColor }}
          >
            {character.line1}
            <br />
            <span style={{ color: character.accent }}>{character.line2}</span>
            {character.line2suffix}
          </div>

          {/* Subtitle */}
          <div
            className="font-body text-sm leading-relaxed opacity-60"
            style={{ color: character.textColor }}
          >
            {workLabel}
          </div>

          {/* Break timer badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full self-start"
            style={{ background: `${character.textColor}14` }}
          >
            <span
              className="font-body text-xs"
              style={{ color: character.accent }}
            >
              休憩
            </span>
            <span
              className="font-ui text-base font-medium tracking-wide"
              style={{ color: character.textColor }}
            >
              {formatTime(breakDuration)}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={onStartBreak}
              className="font-body text-sm px-6 py-3 rounded-xl transition-transform active:scale-[0.97]"
              style={{
                background: character.btnColor,
                color: character.btnTextColor,
              }}
            >
              休憩する
            </button>
            <button
              type="button"
              onClick={onExtend}
              className="font-body text-sm px-6 py-3 rounded-xl border transition-transform active:scale-[0.97]"
              style={{
                background: `${character.textColor}14`,
                color: character.textColor,
                borderColor: `${character.textColor}1F`,
              }}
            >
              あと5分…
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual placeholder until real VTuber sprites are wired up.
 * An abstract silhouette reads as "character" more convincingly than an
 * empty box, without claiming to be a specific person.
 */
function CharacterSilhouette({ character }: { character: Character }) {
  return (
    <div
      aria-hidden="true"
      className="w-55 h-95 relative overflow-hidden rounded-t-full"
      style={{
        background: `linear-gradient(180deg, ${character.accent}33 0%, ${character.accent}0F 55%, transparent 100%)`,
      }}
    >
      <svg
        viewBox="0 0 220 380"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Head */}
        <ellipse
          cx="110"
          cy="118"
          rx="44"
          ry="52"
          fill={character.accent}
          opacity="0.28"
        />
        {/* Shoulders & torso */}
        <path
          d="M110 168
             C 78 172 54 196 46 248
             C 40 292 42 340 46 380
             L 174 380
             C 178 340 180 292 174 248
             C 166 196 142 172 110 168 Z"
          fill={character.accent}
          opacity="0.22"
        />
        {/* Collarbone highlight */}
        <path
          d="M74 200 Q 110 220 146 200"
          fill="none"
          stroke={character.accent}
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="absolute bottom-6 left-1/2 -translate-x-1/2 font-ui text-xs tracking-[0.2em]"
        style={{ color: character.textColor, opacity: 0.45 }}
      >
        {character.world}
      </span>
    </div>
  );
}
