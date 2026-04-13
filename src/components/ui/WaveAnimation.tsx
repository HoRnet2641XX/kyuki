"use client";

interface WaveAnimationProps {
  isPlaying?: boolean;
}

/**
 * Five-bar audio waveform. Inherits its color from the parent via
 * `currentColor`, so callers style it with `text-primary` etc.
 */
export function WaveAnimation({ isPlaying = true }: WaveAnimationProps) {
  const bars = [5, 10, 7, 12, 4];

  return (
    <div className="flex items-end gap-[2px] h-3.5 text-primary">
      {bars.map((h, i) => (
        <div
          key={i}
          className={isPlaying ? "animate-wave" : ""}
          style={{
            width: 2,
            height: h,
            background: "currentColor",
            borderRadius: 1,
            animationDelay: `${i * 0.12}s`,
            transform: isPlaying ? undefined : "scaleY(0.3)",
          }}
        />
      ))}
    </div>
  );
}
