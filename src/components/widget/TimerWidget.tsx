"use client";

import { TimerMode, TimerPhase } from "@/types";
import { formatTime, getCircumference, getStrokeDashoffset } from "@/lib/utils";
import { WaveAnimation } from "@/components/ui/WaveAnimation";

interface TimerWidgetProps {
  mode: TimerMode;
  phase: TimerPhase;
  timeLeft: number;
  totalTime: number;
  session: number;
  isRunning: boolean;
  bgmName: string;
  /** BGM volume, 0–1. */
  volume: number;
  onToggleTimer: () => void;
  onOpenSettings: () => void;
  onOpenCutIn: () => void;
  onVolumeChange: (volume: number) => void;
}

const RING_RADIUS = 72;
const CIRCUMFERENCE = getCircumference(RING_RADIUS);

export function TimerWidget({
  mode,
  phase,
  timeLeft,
  totalTime,
  session,
  isRunning,
  bgmName,
  volume,
  onToggleTimer,
  onOpenSettings,
  onOpenCutIn,
  onVolumeChange,
}: TimerWidgetProps) {
  const progress = totalTime > 0 ? 1 - timeLeft / totalTime : 0;
  const offset = getStrokeDashoffset(CIRCUMFERENCE, progress);

  const stateLabel = !isRunning
    ? "一時停止"
    : phase === "work"
      ? "作業中"
      : "休憩中";

  return (
    <div className="w-80 bg-surface rounded-2xl overflow-hidden border border-border">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="font-ui text-sm font-bold text-text-muted tracking-wider">
          POMODORO
        </span>
        <button
          type="button"
          onClick={onOpenSettings}
          className="w-8 h-8 rounded-full bg-overlay-hover hover:bg-overlay-active flex items-center justify-center transition-colors"
          aria-label="設定を開く"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-text-muted"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </header>

      {/* Timer Ring */}
      <div className="flex flex-col items-center px-4 pt-4 pb-4">
        <button
          type="button"
          onClick={onToggleTimer}
          className="w-40 h-40 relative cursor-pointer group rounded-full"
          aria-label={isRunning ? "タイマーを一時停止" : "タイマーを開始"}
          aria-pressed={isRunning}
        >
          <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
            <circle
              cx="80"
              cy="80"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="2.5"
              className="stroke-border-subtle"
            />
            <circle
              cx="80"
              cy="80"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="2.5"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 80 80)"
              className="stroke-primary transition-all duration-1000 ease-linear opacity-80"
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="font-ui text-4xl font-bold text-text tracking-wider leading-none">
              {formatTime(timeLeft)}
            </div>
            <div className="text-xs text-text-subtle mt-1">{stateLabel}</div>
          </div>
        </button>

        {/* Session Dots */}
        <div
          className="flex gap-1.5 mt-4"
          role="group"
          aria-label={`セッション ${session} / 4`}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${
                i < session
                  ? "bg-primary"
                  : i === session
                    ? "bg-primary shadow-[0_0_0_3px_var(--color-primary-ring)]"
                    : "bg-overlay-active"
              }`}
            />
          ))}
        </div>

        {/* Mode Pills (display-only within the widget) */}
        <div className="flex gap-1 mt-3" aria-hidden="true">
          {(["25/5", "90/20"] as TimerMode[]).map((m) => (
            <div
              key={m}
              className={`font-ui text-xs px-4 py-1 rounded-full ${
                mode === m
                  ? "bg-chip-bg text-chip-text"
                  : "text-text-subtle border border-border-subtle"
              }`}
            >
              {m}
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="w-8 h-px bg-border mx-auto" aria-hidden="true" />

      {/* BGM Bar */}
      <div className="flex items-center gap-2 px-4 py-3">
        <WaveAnimation isPlaying={isRunning && phase === "work"} />
        <span className="font-ui text-xs text-text-subtle flex-1 truncate">
          {bgmName}
        </span>
        {/* Volume control — native range input styled in globals.css.
            The CSS gradient track reads --slider-fill to color the filled
            portion; we update it inline so it stays in sync with value. */}
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          aria-label="音量"
          aria-valuetext={`${Math.round(volume * 100)} パーセント`}
          className="slider w-14"
          style={
            {
              "--slider-fill": `${volume * 100}%`,
            } as React.CSSProperties
          }
        />
      </div>

      {/* Preview Button */}
      <button
        type="button"
        onClick={onOpenCutIn}
        className="w-[calc(100%-2rem)] mx-4 mb-4 py-2 rounded-lg border border-border-subtle bg-primary-soft font-body text-xs text-text-muted hover:bg-overlay-hover transition-colors cursor-pointer"
      >
        カットインプレビュー
      </button>
    </div>
  );
}
