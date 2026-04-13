"use client";

import { useEffect } from "react";
import { Gender, TimerMode, CharacterId } from "@/types";
import { CHARACTERS } from "@/lib/characters";
import { BGM_TRACKS } from "@/lib/bgm";

interface SettingsPanelProps {
  gender: Gender;
  selectedChar: CharacterId;
  mode: TimerMode;
  bgm: string;
  onGenderChange: (g: Gender) => void;
  onCharChange: (id: CharacterId) => void;
  onModeChange: (m: TimerMode) => void;
  onBgmChange: (id: string) => void;
  onClose: () => void;
}

export function SettingsPanel({
  gender,
  selectedChar,
  mode,
  bgm,
  onGenderChange,
  onCharChange,
  onModeChange,
  onBgmChange,
  onClose,
}: SettingsPanelProps) {
  const chars = CHARACTERS[gender];

  // Close on Escape — settings behaves like a modal, so keyboard users
  // should be able to dismiss it without mousing to the X button.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      className="w-85 bg-surface rounded-2xl p-5 border border-border"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2
          id="settings-title"
          className="font-ui text-base font-bold text-text tracking-wide"
        >
          設定
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-overlay-hover hover:bg-overlay-active flex items-center justify-center transition-colors"
          aria-label="設定を閉じる"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-text-muted"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Voice Type */}
      <section className="mb-5" aria-labelledby="voice-type-label">
        <div
          id="voice-type-label"
          className="text-xs font-medium text-text-subtle mb-2 tracking-wider"
        >
          ボイスタイプ
        </div>

        {/* Gender Toggle */}
        <div
          role="radiogroup"
          aria-label="性別"
          className="flex rounded-lg border border-border overflow-hidden mb-3"
        >
          {(["female", "male"] as Gender[]).map((g) => (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={gender === g}
              onClick={() => onGenderChange(g)}
              className={`flex-1 py-2 font-body text-xs text-center transition-colors ${
                gender === g
                  ? "bg-chip-bg text-chip-text"
                  : "text-text-subtle hover:bg-overlay-hover"
              }`}
            >
              {g === "female" ? "女性キャラ" : "男性キャラ"}
            </button>
          ))}
        </div>

        {/* Character Grid */}
        <div
          role="radiogroup"
          aria-label="キャラクター"
          className="grid grid-cols-5 gap-1.5"
        >
          {chars.map((c) => {
            const isSelected = selectedChar === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={c.name}
                onClick={() => onCharChange(c.id)}
                className={`flex flex-col items-center gap-1 py-2 px-1 rounded-xl border-2 transition-all ${
                  isSelected ? "" : "border-border-subtle"
                }`}
                style={
                  isSelected
                    ? { borderColor: c.accent, background: `${c.accent}14` }
                    : undefined
                }
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center relative"
                  style={{ background: `${c.accent}1F` }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: c.accent, opacity: 0.7 }}
                  />
                  {isSelected && (
                    // Checkmark — color-independent selection indicator
                    // (CLAUDE.md: never rely on color alone).
                    <svg
                      className="absolute -right-1 -bottom-1 w-3.5 h-3.5"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <circle cx="8" cy="8" r="7" fill={c.accent} />
                      <path
                        d="M4.5 8.2l2.3 2.3 4.7-4.7"
                        fill="none"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-xs text-text-subtle">{c.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* BGM */}
      <section className="mb-5" aria-labelledby="bgm-label">
        <div
          id="bgm-label"
          className="text-xs font-medium text-text-subtle mb-2 tracking-wider"
        >
          BGM
        </div>
        <div role="radiogroup" aria-labelledby="bgm-label" className="flex flex-col gap-1">
          {BGM_TRACKS.map((t) => {
            const isSelected = bgm === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onBgmChange(t.id)}
                className={`flex items-center gap-2 py-2 px-3 rounded-lg w-full text-left transition-colors ${
                  isSelected ? "bg-primary-soft" : "hover:bg-overlay-hover"
                }`}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  className={isSelected ? "text-primary" : "text-text-subtle"}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span className="font-ui text-sm text-text-muted flex-1">
                  {t.name}
                </span>
                <span className="text-xs text-text-subtle">
                  {isSelected ? "再生中" : t.sub}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Work Mode */}
      <section aria-labelledby="mode-label">
        <div
          id="mode-label"
          className="text-xs font-medium text-text-subtle mb-2 tracking-wider"
        >
          作業モード
        </div>
        <div role="radiogroup" aria-labelledby="mode-label" className="flex gap-2">
          {(["25/5", "90/20"] as TimerMode[]).map((m) => {
            const isSelected = mode === m;
            return (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onModeChange(m)}
                className={`flex-1 py-3 rounded-xl text-center transition-colors border-2 ${
                  isSelected
                    ? "border-primary bg-primary-soft"
                    : "border-border-subtle hover:bg-overlay-hover"
                }`}
              >
                <span className="block font-ui text-lg font-bold text-text">
                  {m}
                </span>
                <span className="block text-xs text-text-subtle mt-0.5">
                  {m === "25/5" ? "ポモドーロ" : "ディープワーク"}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
